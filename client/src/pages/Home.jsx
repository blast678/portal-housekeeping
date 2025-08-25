import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar'; // ✅ Import Navbar

const Home = () => {
  const previewServices = [
    { name: 'Vacuum Cleaning', image: 'https://media.istockphoto.com/id/1254789067/photo/a-tidy-space-is-a-happy-place.jpg?s=612x612&w=0&k=20&c=RKxLCkJkkLUMe4dqDEP6QTK1fW0cVS0sWlYTHSeR1tg=' },
    { name: 'Mopping', image: 'https://t3.ftcdn.net/jpg/04/98/97/18/360_F_498971841_NZlE5wJz3p2jWmihezIH602Nk7N2qJk7.jpg' },
    { name: 'Watering Plants', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTneVn9xD0zz5JHPyYUv2NafWIbDmgZQNCntA&s' }
  ];

  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      <Navbar /> {/* ✅ Added Navbar */}

      {/* Hero Section */}
      <div style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),
                          url('https://images.unsplash.com/photo-1600172454503-1dd99e42c0f8?auto=format&fit=crop&w=1350&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '100vh',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 20px'
      }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '15px' }}>
          🏠 Welcome to the Housekeeping Portal
        </h1>
        <p style={{ fontSize: '1.2rem', maxWidth: '600px', marginBottom: '25px' }}>
          We keep your home sparkling clean, fresh, and beautiful.  
          From floors to plants — we handle it all with care and professionalism.
        </p>
        <Link to="/services" style={{
          padding: '12px 25px',
          backgroundColor: '#ff9900',
          color: '#fff',
          fontSize: '1.1rem',
          borderRadius: '5px',
          textDecoration: 'none',
          fontWeight: 'bold',
          boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
          transition: 'background-color 0.3s ease'
        }}
        onMouseOver={e => e.target.style.backgroundColor = '#cc7a00'}
        onMouseOut={e => e.target.style.backgroundColor = '#ff9900'}>
          Explore Our Services
        </Link>
      </div>

      {/* Service Preview Section */}
      <div style={{ padding: '50px 20px', maxWidth: '1100px', margin: 'auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>
          Our Popular Services
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px'
        }}>
          {previewServices.map((service, index) => (
            <div key={index} style={{
              backgroundColor: '#fff',
              borderRadius: '8px',
              overflow: 'hidden',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              textAlign: 'center'
            }}>
              <img src={service.image} alt={service.name} style={{ width: '100%', height: '160px', objectFit: 'cover' }} />
              <h3 style={{ padding: '15px 0 10px', fontSize: '1.2rem' }}>{service.name}</h3>
              <Link to="/services" style={{
                display: 'inline-block',
                marginBottom: '15px',
                padding: '8px 15px',
                backgroundColor: '#007bff',
                color: '#fff',
                borderRadius: '4px',
                textDecoration: 'none',
                fontWeight: 'bold'
              }}>
                Go to Services
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
