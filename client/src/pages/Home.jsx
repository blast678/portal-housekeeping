import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const previewServices = [
  {
    name: 'Vacuum Cleaning',
    image: 'https://media.istockphoto.com/id/1254789067/photo/a-tidy-space-is-a-happy-place.jpg?s=612x612&w=0&k=20&c=RKxLCkJkkLUMe4dqDEP6QTK1fW0cVS0sWlYTHSeR1tg=',
  },
  {
    name: 'Mopping',
    image: 'https://t3.ftcdn.net/jpg/04/98/97/18/360_F_498971841_NZlE5wJz3p2jWmihezIH602Nk7N2qJk7.jpg',
  },
  {
    name: 'Watering Plants',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTneVn9xD0zz5JHPyYUv2NafWIbDmgZQNCntA&s',
  },
];

const Home = () => {
  return (
    <div style={{ fontFamily: 'Poppins, Arial, sans-serif', background: 'linear-gradient(120deg, #171e3a 0%, #2e3867 100%)', minHeight: '100vh' }}>
      <Navbar />

      {/* Hero Section */}
      <div
        style={{
          background: 'linear-gradient(110deg, rgba(23,30,58,0.95) 70%, rgba(255,212,84,0.14) 100%), url("https://images.unsplash.com/photo-1600172454503-1dd99e42c0f8?auto=format&fit=crop&w=1350&q=80") no-repeat center/cover',
          minHeight: '100vh',
          color: '#fff',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '0 20px',
          position: 'relative',
        }}
      >
        {/* Gold Glow */}
        <div
          style={{
            position: 'absolute',
            top: '80px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle, #ffd45455 0%, transparent 70%)',
            filter: 'blur(70px)',
            zIndex: 0,
            opacity: 0.5,
            pointerEvents: 'none'
          }}
        />
        <h1
          style={{
            fontSize: '3.2rem',
            fontWeight: 700,
            marginBottom: 20,
            marginTop: 44,
            letterSpacing: '-2px',
            color: '#FFD454',
            textShadow: '0 2px 24px #fff5,0 4px 50px #ffe47a55',
            zIndex: 2
          }}
        >
          Welcome to <span style={{ color: '#FFF', position: 'relative' }}>
            Premium
            <span style={{ color: '#FFD454', textShadow: '0 0 8px #ffe47a,0 2px 24px #fff7', fontWeight: 900, marginLeft: 8 }}>Housekeeping</span>
          </span>
        </h1>
        <p style={{
          fontSize: '1.35rem',
          maxWidth: '560px',
          margin: '0 auto 32px',
          color: '#ffd454',
          letterSpacing: '0.01em',
        }}>
          ✨ Experience luxury, cleanliness and true comfort every day.<br />
          <span style={{ color: "#fff" }}>Let Premium give your home the care it deserves!</span>
        </p>
        <p style={{
          fontSize: "1.18rem",
          color: "#f5f5f5",
          maxWidth: 500,
          marginBottom: 40,
          lineHeight: 1.6,
          opacity: 0.92
        }}>
          Trusted by hundreds for our <span style={{ color: "#ffd454", fontWeight: "bold" }}>exceptional quality, reliable staff</span>,
          and a golden touch in every room. Let us turn your space into the best version of itself.
        </p>
        <Link
          to="/services"
          style={{
            padding: '18px 42px',
            background: 'linear-gradient(93deg, #FFD454 0%, #FFA600 80%)',
            color: '#232532',
            fontSize: '1.15rem',
            borderRadius: '48px',
            letterSpacing: '1px',
            textDecoration: 'none',
            fontWeight: 'bold',
            boxShadow: '0 8px 24px 0 #ffd45455,0 0 40px #FFD45499',
            border: "none",
            outline: "none",
            position: "relative",
            zIndex: 1,
            transition: 'all 0.23s ease',
          }}
          onMouseOver={e => e.target.style.background = '#FFBE43'}
          onMouseOut={e => e.target.style.background = 'linear-gradient(93deg, #FFD454 0%, #FFA600 80%)'}>
          Discover Our Services
        </Link>
      </div>

      {/* Service Preview Section */}
      <div style={{
        padding: '62px 20px 48px',
        maxWidth: '1170px',
        margin: '-140px auto 0 auto',
        position: 'relative',
        zIndex: 10,
      }}>
        <h2 style={{
          textAlign: 'center',
          color: '#FFD454',
          fontSize: '2.3rem',
          fontWeight: 800,
          marginBottom: '40px',
          letterSpacing: '-1px',
          textShadow: '0 4px 40px #FFD45466'
        }}>
          Our Most Loved Services
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
          gap: '32px',
        }}>
          {previewServices.map((service, index) => (
            <div key={index}
              style={{
                background: 'linear-gradient(115deg, #fff 73%, #FFD45422 100%)',
                borderRadius: '18px',
                overflow: 'hidden',
                boxShadow: '0 4px 28px #10153c19, 0 2px 8px #FFD45422',
                textAlign: 'center',
                position: 'relative'
              }}>
              <img src={service.image} alt={service.name}
                style={{
                  width: '100%',
                  height: '179px',
                  objectFit: 'cover',
                  filter: 'brightness(1.03) saturate(1.12)',
                }} />
              <h3 style={{ padding: '18px 0 8px', fontSize: '1.19rem', color: '#232532', fontWeight: 700 }}>
                {service.name}
              </h3>
              <Link
                to="/services"
                style={{
                  display: 'inline-block',
                  marginBottom: '19px',
                  padding: '10px 26px',
                  backgroundColor: '#2e3867',
                  color: '#FFD454',
                  borderRadius: '21px',
                  textDecoration: 'none',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  boxShadow: '0 2px 8px #ffbe4350',
                  letterSpacing: '0.5px',
                  transition: 'background 0.25s, color 0.25s'
                }}
                onMouseOver={e => {
                  e.currentTarget.style.background = '#FFD454';
                  e.currentTarget.style.color = '#18204d';
                }}
                onMouseOut={e => {
                  e.currentTarget.style.background = '#2e3867';
                  e.currentTarget.style.color = '#FFD454';
                }}
              >
                Book Now
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer style={{
        padding: '30px 0 12px',
        background: '#232532',
        color: '#FFD454',
        fontWeight: 600,
        textAlign: 'center',
        fontSize: '1.09rem'
      }}>
        Premium Housekeeping &copy; {new Date().getFullYear()} &mdash; Crafted for your comfort ✨
      </footer>
    </div>
  );
};

export default Home;
