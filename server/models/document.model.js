import mongoose from 'mongoose';

const docSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Document name is required'],
      trim: true,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Document owner is required'],
    },
    collaborators: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    content: {
      type: Array,
      default: [
        {
          type: 'paragraph',
          children: [
            { text: 'This is a simple rich text editor! Much better than a ' },
            { text: '<textarea>', code: true },
            { text: '!' },
          ],
        },
      ],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const DocModel = mongoose.model('Document', docSchema);

export default DocModel;
