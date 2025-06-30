import React from 'react';
import { Footer } from 'flowbite-react';
import { Link } from 'react-router-dom';
import { BsFacebook, BsInstagram, BsTwitter, BsGithub } from 'react-icons/bs';
import miragelogotransparent from '../images/miragelogotransparent.png';

const FooterCom = () => {
  return (
    <Footer container className="border border-t-8" style={{ borderColor: '#FFCAD4', backgroundColor: '#9D8189' }}>
      <div className='w-full max-w-7xl mx-auto text-black'> {/* Added text-black here */}
        <div className='grid w-full justify-between sm:flex md:grid-cols-1'>
          <div className='mt-5'>
            <Link
              to="/"
              className="self-center whitespace-nowrap text-lg sm:text-xl font-semibold dark:text-white"
            >
              <span className="px-2 py-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-lg text-white">
                MIRAGE
              </span>
            </Link>
          </div>

          <div className='grid grid-cols-2 gap-8 mt-4 sm:grid-cols-3 sm:gap-6'>
            <div>
              <Footer.Title title="About Us" className="text-black" /> {/* Added className */}
              <Footer.LinkGroup col>
                <Footer.Link
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-black" // Added className
                >
                  Facebook
                </Footer.Link>
              </Footer.LinkGroup>
    
              <Footer.LinkGroup col>
                <Footer.Link
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-black" // Added className
                >
                  Instagram
                </Footer.Link>
              </Footer.LinkGroup>
            </div>

            <div>
              <Footer.Title title="FOLLOW US" className="text-black" /> {/* Added className */}
              <Footer.LinkGroup col>
                <Footer.Link
                  href="https://www.github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-black" // Added className
                >
                  Git Hub
                </Footer.Link>
              </Footer.LinkGroup>
            </div>
          </div>

          <div>
            <Footer.Title title='Legal' className="text-black" /> {/* Added className */}
            <Footer.LinkGroup col>
              <Footer.Link href='#' className="text-black">Privacy Policy</Footer.Link> {/* Added className */}
              <Footer.Link href='#' className="text-black">Terms &amp; Conditions</Footer.Link> {/* Added className */}
            </Footer.LinkGroup>
          </div>
        </div>

        <Footer.Divider />

        <div className='w-full sm:flex sm:items-center sm:justify-between mt-4'>
          <Footer.Copyright
            href='#'
            by="FYP Students"
            year={new Date().getFullYear()}
            className="text-black" // Added className
          />
          <div className="flex gap-6 sm:mt-0 mt-4 sm:justify-center">
            <Footer.Icon href='https://www.facebook.com' icon={BsFacebook} className="text-black" />
            <Footer.Icon href='https://www.instagram.com' icon={BsInstagram} className="text-black" />
            <Footer.Icon href='https://twitter.com' icon={BsTwitter} className="text-black" />
            <Footer.Icon href='https://github.com' icon={BsGithub} className="text-black" />
          </div>
        </div>
      </div>
    </Footer>
  );
}

export default FooterCom;