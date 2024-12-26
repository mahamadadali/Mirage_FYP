import { Alert, Button, FileInput, Select, TextInput } from 'flowbite-react'
import React, { useState } from 'react'
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Link, useNavigate } from 'react-router-dom';

const CreatePoem = () => {

  const [formData, setFormData] = useState({});
  const [PublishError, setPublishError] = useState(null);

  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/poem/create', {
        method: 'POST',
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
        Create your Poem 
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
          />

          <Select
          onChange={(e) => setFormData({...formData, genres: e.target.value})}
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
        />

        <Button type= "submit" style={{ color: 'white', backgroundColor: '#F4ACB7' }}>
          Publish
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

export default CreatePoem
