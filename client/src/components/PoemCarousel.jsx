// import PoemCard from './PoemCard';
// import { useRef, useState, useEffect } from 'react';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

// export default function PoemCarousel({ poems }) {
//     const scrollRef = useRef(null);
//     const containerRef = useRef(null);
//     const [isHovered, setIsHovered] = useState(false);

//     const scroll = (direction) => {
//         if (scrollRef.current) {
//             scrollRef.current.scrollBy({
//                 left: direction === 'left' ? -300 : 300,
//                 behavior: 'smooth',
//             });
//         }
//     };

//     useEffect(() => {
//         const el = scrollRef.current;
//         if (!el) return;

//         let startX = 0;
//         let scrollLeft = 0;
//         let isDown = false;

//         const handleTouchStart = (e) => {
//             isDown = true;
//             startX = e.touches[0].pageX - el.offsetLeft;
//             scrollLeft = el.scrollLeft;
//         };

//         const handleTouchMove = (e) => {
//             if (!isDown) return;
//             const x = e.touches[0].pageX - el.offsetLeft;
//             const walk = (x - startX) * 1.5;
//             el.scrollLeft = scrollLeft - walk;
//         };

//         const handleTouchEnd = () => {
//             isDown = false;
//         };

//         el.addEventListener('touchstart', handleTouchStart);
//         el.addEventListener('touchmove', handleTouchMove);
//         el.addEventListener('touchend', handleTouchEnd);

//         return () => {
//             el.removeEventListener('touchstart', handleTouchStart);
//             el.removeEventListener('touchmove', handleTouchMove);
//             el.removeEventListener('touchend', handleTouchEnd);
//         };
//     }, []);

// //     return (
// //         <div
// //             ref={containerRef}
// //             style={{
// //                 position: 'relative',
// //                 padding: '20px 0',
// //                 maxWidth: '100%',
// //                 overflow: 'hidden',
// //             }}
// //             onMouseEnter={() => setIsHovered(true)}
// //             onMouseLeave={() => setIsHovered(false)}
// //         >
// //             {/* Left Arrow */}
// //             <button
// //                 onClick={() => scroll('left')}
// //                 style={{
// //                     ...navBtnStyle,
// //                     left: 0,
// //                     opacity: isHovered ? 1 : 0,
// //                     transition: 'opacity 0.3s ease',
// //                 }}
// //                 className="carousel-arrow"
// //             >
// //                 <ChevronLeft size={24} />
// //             </button>

// //             {/* Scrollable Carousel */}
// //             <div
// //                 ref={scrollRef}
// //                 style={{
// //                     display: 'flex',
// //                     overflowX: 'hidden',
// //                     scrollSnapType: 'x mandatory',
// //                     gap: '16px',
// //                     padding: '10px 16px',
// //                     scrollBehavior: 'smooth',
// //                     width: '100%',
// //                 }}
// //             >
// //                 {poems.map((poem) => (
// //                     <div
// //                         key={poem._id}
// //                         style={{
// //                             flex: '0 0 auto',
// //                             scrollSnapAlign: 'start',
// //                             minWidth: '280px',
// //                             maxWidth: '320px',
// //                             width: '100%',
// //                         }}
// //                     >
// //                         <PoemCard poem={poem} />
// //                     </div>
// //                 ))}
// //             </div>

// //             {/* Right Arrow */}
// //             <button
// //                 onClick={() => scroll('right')}
// //                 style={{
// //                     ...navBtnStyle,
// //                     right: 0,
// //                     opacity: isHovered ? 1 : 0,
// //                     transition: 'opacity 0.3s ease',
// //                 }}
// //                 className="carousel-arrow"
// //             >
// //                 <ChevronRight size={24} />
// //             </button>

// //             {/* Hide arrows on mobile */}
// //             <style>
// //                 {`
// //                     @media (max-width: 768px) {
// //                         .carousel-arrow {
// //                             display: none !important;
// //                         }
// //                     }
// //                 `}
// //             </style>
// //         </div>
// //     );
// // }

//   return (
//     <div
//       style={{
//         display: 'grid',
//         gridTemplateColumns: 'repeat(3, 1fr)', // 3 columns
//         gridTemplateRows: 'repeat(2, auto)',  // 2 rows
//         gap: '16px',
//         padding: '20px 16px',
//         maxWidth: '100%',
//       }}
//     >
//       {poems.slice(0, 6).map((poem) => (
//         <div
//           key={poem._id}
//           style={{
//             borderRadius: '12px',
//             width: '100%',
//           }}
//         >
//           <PoemCard poem={poem} />
//         </div>
//       ))}
//     </div>
//   );
// }

// const navBtnStyle = {
//     position: 'absolute',
//     top: '50%',
//     transform: 'translateY(-50%)',
//     backgroundColor: '#fff',
//     border: 'none',
//     borderRadius: '50%',
//     boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
//     padding: '8px',
//     cursor: 'pointer',
//     zIndex: 10,
// };
import PoemCard from './PoemCard';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function PoemGridCarousel({ poems }) {
  const ITEMS_PER_PAGE = 6;
  const totalPages = Math.ceil(poems.length / ITEMS_PER_PAGE);

  const [currentPage, setCurrentPage] = useState(0);

  const handlePrev = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1));
  };

  // Get poems for current page
  const currentPoems = poems.slice(
    currentPage * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE + ITEMS_PER_PAGE
  );

  return (
    <div
      style={{
        position: 'relative',
        maxWidth: '100%',
        padding: '10px 15px',
      }}
    >
      {/* Left Arrow */}
      <button
        onClick={handlePrev}
        disabled={currentPage === 0}
        style={{
          ...navBtnStyle,
          left: 0,
          opacity: currentPage === 0 ? 0.3 : 1,
          cursor: currentPage === 0 ? 'not-allowed' : 'pointer',
        }}
        aria-label="Previous page"
      >
        <ChevronLeft size={24} />
      </button>

      {/* Grid of poems */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'repeat(2, auto)',
          gap: '10px',
          margin: '0 48px', // space for arrows
        }}
      >
        {currentPoems.map((poem) => (
          <div key={poem._id} style={{ borderRadius: '12px', width: '100%' }}>
            <PoemCard poem={poem} />
          </div>
        ))}
      </div>

      {/* Right Arrow */}
      <button
        onClick={handleNext}
        disabled={currentPage === totalPages - 1}
        style={{
          ...navBtnStyle,
          right: 0,
          opacity: currentPage === totalPages - 1 ? 0.3 : 1,
          cursor: currentPage === totalPages - 1 ? 'not-allowed' : 'pointer',
        }}
        aria-label="Next page"
      >
        <ChevronRight size={24} />
      </button>

      {/* Hide arrows on small screens */}
      <style>{`
        @media (max-width: 768px) {
          button {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}

const navBtnStyle = {
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  backgroundColor: '#fff',
  border: 'none',
  borderRadius: '50%',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  padding: '8px',
  zIndex: 10,
};
