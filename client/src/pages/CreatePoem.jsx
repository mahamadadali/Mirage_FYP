import { Alert, Button, Select, TextInput } from 'flowbite-react';
import React, { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { useNavigate, useLocation } from 'react-router-dom';
import { IoIosArrowBack } from 'react-icons/io'; 
import DashSidebar from '../components/DashSidebar';
import DashProfile from '../components/DashProfile';

const CreatePoem = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // const [formData, setFormData] = useState({});
  const [PublishError, setPublishError] = useState(null);
  const [formData, setFormData] = useState({prompt: location.state?.prompt || "", });
 
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/poem/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setPublishError(data.message);
        return;
      }

      if (res.ok) {
        setPublishError(null);
        navigate(`/poem/${data.slug}`);
      }
    } catch (error) {
      setPublishError('Something went wrong');
    }
  };

  const handleDraft = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('api/document/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setPublishError(data.message);
        return;
      }

      if (res.ok) {
        setPublishError(null);
        navigate(`/document/${data.slug}`);
      }
    } catch (error) {
      setPublishError('Something went wrong');
    }
  };

  const handleBack = () => {
    navigate(-1); // Navigates to the previous page
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="md:w-56">
        <DashSidebar />
      </div>

      {/* Content area */}
      <div className="flex-1 min-h-screen mt-20 px-4">
        {/* Back button */}
        <div className="mb-4">
          <button
            onClick={handleBack}
            className="flex items-center text-[#3D3A4B] text-s"
          >
            <IoIosArrowBack className="mr-2" />
            Back
          </button>
        </div>
    <div className="p-3 max-w-3xl mx-auto min-h-screen">
       {/* <div className="mb-4">
                <button
                  onClick={handleBack}
                  className="flex items-center text-[#3D3A4B] text-s"
                >
                  <IoIosArrowBack className="mr-2" />
                  Back
                </button>
              </div> */}

      <h1 className="text-center text-3xl my-7 font-bold" style={{ color: '#9D8189' }}>
        Create your Poem
      </h1>

      <form className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 sm:flex-row justify-between">
          <TextInput
            type="text"
            placeholder="Title"
            required
            id="title"
            className="flex-1"
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />

          <Select
            onChange={(e) => setFormData({ ...formData, genres: e.target.value })}
          >
            <option value="" disabled selected>
              Select a Genre
            </option>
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

        <TextInput
          type="text"
          placeholder="Prompt/Inspiration"
          required
          id="prompt"
          className="flex-1"
          value={formData.prompt} 
          onChange={(e) => setFormData({ ...formData, prompt: e.target.value })}
        />

        <ReactQuill
          theme="snow"
          className="h-72 mb-12"
          required
          onChange={(value) => {
            setFormData({ ...formData, content: value });
          }}
        />

        <div className="flex justify-center gap-4">
          <Button
            type="button"
            style={{ color: 'white', backgroundColor: '#F4ACB7' }}
            onClick={handleDraft}
          >
            Draft
          </Button>

          <Button
            type="submit"
            style={{ color: 'white', backgroundColor: '#F4ACB7' }}
            onClick={handleSubmit}
          >
            Publish
          </Button>
        </div>

        {PublishError && (
          <Alert className="mt-5" color="failure">
            {PublishError}
          </Alert>
        )}
      </form>
    </div>
    </div>
    </div>
  );
};

export default CreatePoem;
