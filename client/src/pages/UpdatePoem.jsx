import { Alert, Button, FileInput, Select, TextInput } from 'flowbite-react'
import React, { useEffect, useState } from 'react'
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

const UpdatePoem = () => {

  const [formData, setFormData] = useState({});
  const [PublishError, setPublishError] = useState(null);

  const { currentUser } = useSelector((state) => state.user);
 
  const navigate = useNavigate();
  const { poemId } = useParams();


  useEffect(() => {
    try {
       const fetchPoem = async () => {
        const res = await fetch(`/api/poem/getpoems?poemId=${poemId}`);
        const data = await res.json();

        if(!res.ok) {
            console.log(data.message);
            setPublishError(data.message);
            return;
        }

        if(res.ok) {
            setPublishError(null);
            setFormData(data.poems[0]);
        }
       };
       fetchPoem();

    } catch (error) {
      console.log(error.message);  
    }
  }, [poemId]);



  const handleSubmit = async (e) => {
  
    e.preventDefault();
   
    try {
      const res = await fetch(`/api/poem/updatepoem/${formData._id}/${currentUser._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json ();

      if(!res.ok) {
        setPublishError(data.message);
        return;
      }

      if(res.ok) {
        setPublishError(null);
        navigate(`/poem/${data.slug}`);
      }

    } catch (error) {
      setPublishError('Something went wrong');
    }
  };

  return (
    <div className='p-3 max-w-3xl mx-auto min-h-screen'>
      <h1 className="text-center text-3xl my-7 font-bold" style={{ color: '#9D8189' }}> 
        Update your Poem 
        </h1>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>  

        <div className="flex flex-col gap-4 sm:flex-row justify-between">
          <TextInput 
          type="text"
          placeholder="Title"
          required
          id="title"
          className="flex-1"
          onChange={(e) => setFormData({...formData, title: e.target.value})}
          value={formData.title}
          />

          <Select
          onChange={(e) => setFormData({...formData, genres: e.target.value})}
          value={formData.genres}
          >
            <option value="uncategorized">Select a Genre</option>
            <option value="classic">Classic</option>
            <option value="Nature">Nature</option>
            <option value="Inspirational">Inspirational</option>

            <option value="Romantic">Romantic</option>
            <option value="Modern">Modern</option>
            <option value="Haiku">Haiku</option>
            <option value="Narrative">Narrative</option>
            <option value="Free Verse">Free Verse</option>
          </Select>
        </div> 

        <ReactQuill 
        theme="snow"
        className="h-72 mb-12"
        required
        onChange={(value) => {
          setFormData({...formData, content: value});
        }}
        value={formData.content}
        />

        <Button type= "submit" style={{ color: 'white', backgroundColor: '#F4ACB7' }}>
          Update Poem
        </Button>

        { PublishError && (
          <Alert className='mt-5' color='failure'>
            {PublishError}
          </Alert>
        )}

<Link to="/dashboard?tab=poems">
          <Button 
            type="button" 
            style={{ 
              color: 'white', 
              backgroundColor: '#F4ACB7', 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center', 
              width: '100%' 
            }}
          >
           Back
          </Button>
        </Link>

      </form>
     
    </div>
  )
}

export default UpdatePoem
