import { errorHandler } from "../utils/error.js";
import Poem from "../models/poem.model.js";
import Upvote from "../models/upvote.model.js";
import Comment from "../models/comment.model.js";

function stripHtmlTags(html) {
    return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  }
  
  function detectReadingContexts(content) {
    const keywords = {
      Relaxation: ['calm', 'peace', 'rest', 'quiet', 'soothing'],
      Inspiration: ['rise', 'light', 'hope', 'dream', 'spark'],
      Heartbreak: ['loss', 'gone', 'tears', 'break', 'pain'],
      Motivation: ['fight', 'win', 'push', 'power', 'drive'],
      Reflection: ['past', 'mirror', 'thought', 'remember', 'look back'],
    };
  
    const cleanContent = stripHtmlTags(content).toLowerCase();
    let result = new Set();
  
    for (let context in keywords) {
      for (let word of keywords[context]) {
        if (cleanContent.includes(word)) {
          result.add(context);
          break;
        }
      }
    }
  
    // return [...result.length ? result : ['Reflection']];
    return result.size > 0 ? [...result] : ['Reflection'];
  }
  
  
function buildStereotypeGroup(tone, genre, contexts) {
  return contexts.map(ctx => `${tone}-${genre}-${ctx}`);
}
  
export const createPoem = async (req, res, next) => {
    if (!req.user) {
        return next(errorHandler(403, "You are not authorized to create a poem"));
    }


    if (!req.body.title || !req.body.content) {
        return next(errorHandler(400, "Title and content are required"));
    }

    const slug = req.body.title.split(' ').join('-').toLowerCase().replace(/[^a-zA-Z0-9-]/g, '');
    const collaboratorIds = req.body.collaboratorIds || [""];
    const readingContexts = detectReadingContexts(req.body.content);
    const stereotypeGroup = buildStereotypeGroup(req.body.tones, req.body.genres, readingContexts);
    const newPoem = new Poem({
        ...req.body, 
        slug,
        userId: req.user.id,
        collaboratorIds,
        readingContexts,
        stereotypeGroup,
    });

    try {
        const savedPoem = await newPoem.save();
        res.status(201).json(savedPoem);
    } catch (error) {
       next(error); 
    }

};


export const getPoems = async (req, res, next) => {

    try {

        const startIndex = parseInt(req.query.startIndex) ||  0;
        
        const limit = parseInt(req.query.limit) || 9;

        const sortDirection = req.query.order === 'asc' ? 1 : -1;

        const poems = await Poem.find({
            ...(req.query.userId && { userId: req.query.userId}),
            ...(req.query.genres && { genres: req.query.genres }),
            ...(req.query.slug && { slug: req.query.slug}),
            ...(req.query.poemId && { _id: req.query.poemId}),
            ...(req.query.collaboratorId && { collaboratorIds: { $in: [req.query.collaboratorId]}}),
            ...(req.query.searchTerm && { 
                $or: [
                    { title: {$regex: req.query.searchTerm, $options: 'i'} },
                    { content: {$regex: req.query.searchTerm, $options: 'i'} },  

                ],
            }),
        }).sort({ updatedAt: sortDirection }).skip(startIndex).limit(limit);

        const totalPoems = await Poem.countDocuments();

        const now = new Date();

        const oneMonthAgo = new Date(
            now.getFullYear(),
            now.getMonth() -1,
            now.getDate()
        );

        const lastMonthPoems = await Poem.find({
            createdAt: { $gte: oneMonthAgo },
        })

        res.status(200).json({
            poems,
            totalPoems,
            lastMonthPoems,
        });
        

    } catch (error) {
        next(error);
        }
};




export const deletePoem = async (req, res, next) => {
    if (!req.user.isAdmin && req.user.id !== req.params.userId) {
        return next(errorHandler(403, "You are not authorized to delete this poem"));
    }

    try {
        const deletedPoem = await Poem.findByIdAndDelete(req.params.poemId);

        if (!deletedPoem) {
            return next(errorHandler(404, "Poem not found"));
        }

       
        await Upvote.deleteMany({ poemId: req.params.poemId });

        await Comment.deleteMany({ poemId: req.params.poemId });

        res.status(200).json("Poem and its associated upvotes and comments have been deleted");
    } catch (error) {
        next(error);
    }
};




export const updatePoem = async (req, res, next) => {
    if (!req.user || req.user.id !== req.params.userId) {
        return next(errorHandler(403, "You are not authorized to update this poem"));
    }

    try {
        const updatedPoem = await Poem.findByIdAndUpdate(req.params.poemId, {
         $set: {
            title: req.body.title,
            content: req.body.content,
            genres: req.body.genres,
         },   
        },
        { new: true}
    );
    res.status(200).json(updatedPoem);
    } catch (error) {
        next(error);
    }
};


export const getAllPoemsForAdmin = async (req, res, next) => {
    if (!req.user.isAdmin) {
        return next(errorHandler(403, "UnAuthorized"));
    }

    try {
        const startIndex = parseInt(req.query.startIndex) || 0;
        const limit = parseInt(req.query.limit) || 9;
        const sortDirection = req.query.order === 'asc' ? 1 : -1;

        const poems = await Poem.find()
            .sort({ updatedAt: sortDirection })
            .skip(startIndex)
            .limit(limit);

        const totalPoems = await Poem.countDocuments();

        const now = new Date();
        const oneMonthAgo = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());

        const lastMonthPoems = await Poem.countDocuments({
            createdAt: { $gte: oneMonthAgo },
        });

        res.status(200).json({
            poems,
            totalPoems,
            lastMonthPoems,
        });
    } catch (error) {
        next(error);
    }
};

export const getPoemsByGenre = async (req, res, next) => {
    try {
        const { genre } = req.params;

        if (!genre) {
            return next(errorHandler(400, "Genre parameter is required"));
        }

        // const poems = await Poem.find({ genres: genre });
        const poems = await Poem.find({ genres: { $regex: new RegExp(`^${req.params.genre}$`, 'i') } });


        if (poems.length === 0) {
            return res.status(404).json({ message: "No poems found for this genre" });
        }

        res.status(200).json(poems);
    } catch (error) {
        next(error);
    }
};

