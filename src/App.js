import React, { useState,  useEffect, useRef } from 'react';
import './App.css'; 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faSquareXTwitter, faYoutube, faInstagram } from '@fortawesome/free-brands-svg-icons';

// Spotify Logos 
import spotifyLogo from './images/hulu-logo-bg.png'
import disney from './images/logos/logo.png'
import maxBundle from './images/logos/logo1.png'
import imageLogo from './images/logos/logo3.svg';

// Live Sports
import logo1 from './images/logo/logo 1.jpg';
import logo2 from './images/logo/logo 2.png';
import logo3 from './images/logo/logo 3.png';
import mlbLogo from './images/logo/mlb.webp';
import nflLogo from './images/logo/nfl.webp';

// Breaking News
import breakingNewsLogo1 from './images/logo/b1.jpg';
import breakingNewsLogo2 from './images/logo/b2.jpg';
import breakingNewsLogo3 from './images/logo/b3.png';
import breakingNewsLogo4 from './images/logo/b4.png';
import sportsImage from './images/live-sport-image.webp';
import tvNewsImage from './images/logo/tvnews.jpg';
import nextDisplayImage from './images/next-display.webp';


// Image Grid Section
import movie1 from './images/movies/o1.jpeg';
import movie2 from './images/movies/o2.jpeg';
import huluOriginals from './images/movies/hulu orginals.jpeg';
import movie4 from './images/movies/o4.jpeg';

// Biggest Events
import biggestEvent1 from './images/logo/p1.png';
import biggestEvent2 from './images/logo/p2.png';
import biggestEvent3 from './images/logo/p3.png';
import biggestEvent4 from './images/logo/p4.png';


const App = () => {
  const [content, setContent] = useState({
    title: 'Live Sports',
    text: 'Catch your games at home or on the go. Stream live games from major college and pro leagues, including the NCAA®, NBA, NHL, NFL, and more.',
    imageUrl: sportsImage,
    circleImages: [
      logo1,
      logo2,
      logo3,
      mlbLogo,
      nflLogo
    ]
  });

  const [showAddons, setShowAddons] = useState(false);

  const changeContent = (type) => {
    let newContent = {};
    if (type === 'liveSports') {
      newContent = {
        title: 'Live Sports',
        text: 'Catch your games at home or on the go. Stream live games from major college and pro leagues, including the NCAA®, NBA, NHL, NFL, and more.',
        imageUrl: sportsImage,
        circleImages: [
          logo1,
          logo2,
          logo3,
          mlbLogo
        ]
      };
    } else if (type === 'breakingNews') {
      newContent = {
        title: 'Breaking News',
        text: 'Keep pace with what\'s going on locally and globally with trusted opinions from all the top news networks.',
        imageUrl: tvNewsImage,
        circleImages: [
          breakingNewsLogo1,
          breakingNewsLogo2,
          breakingNewsLogo3,
          breakingNewsLogo4
        ]
      };
    } else if (type === 'biggestEvents') {
      newContent = {
        title: 'Biggest Events',
        text: 'Spectacular, can\'t-miss moments like the Olympics, Grammys®, Oscars®, Emmys®, and more.',
        imageUrl: nextDisplayImage,
        circleImages: [
          biggestEvent1, // Assuming you have these images imported as well
          biggestEvent2,
          biggestEvent3,
          biggestEvent4
        ]
      };
    }
    setContent(newContent);
  };

  const toggleAddons = () => {
    setShowAddons(!showAddons);
  };


  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    // Add event listener to handle clicks outside the dropdown
    window.addEventListener('click', handleClickOutside);
    return () => {
      // Cleanup the event listener on component unmount
      window.removeEventListener('click', handleClickOutside);
    };
  }, []);

  return (
    <div className='sectionWrap'>
    <div className="bgColor">
      <nav>
        <ul>
          <li>
            <a href="">
              <img src={spotifyLogo} alt="Logo" title="Hulu" className="huluLogo" />
            </a>
          </li>
          <li>
            <a href="">
              <button>LOG IN</button>
            </a>
          </li>
        </ul>
      </nav>

      <section className="bgColorText">
        <div className="bgFlex">
          <div className="bgText" style={{ padding: '9rem 0 0 0' }}>
            <h4 className="h4">Disney Bundle Trio Basic</h4>
            <img src={disney} alt="" width="410px" className="imageLeft" />
            <h1 className="h1">All with ads for $16.99/Month.</h1>
            <button className="btn">Get All Three</button>
            <a href="">
              <span>Terms apply</span>
            </a>
            <a href="" className="signUp">
              <span className="signUp">Sign Up for Hulu Only</span>
            </a>
          </div>

          <div className="bgText s">
            <h4>Disney+, Hulu Max-Bundle</h4>
            <img src={maxBundle} alt="" width="440px" className="imageRight" />
            <h1>Plans Starting with $16.99/Month.</h1>
            < button className="btns">Learn More</button>
            <a href="">
              <span>Terms apply</span>
            </a>
          </div>
        </div>
      </section>
      </div>

      <section className="blockSection">
        <div className="logoContent">
          <img src={imageLogo} alt="" width="270px" />
          <div>
            <h4>Basic Bundle Duo Basic</h4>
            <p>Both with ads, for $10.22/Month</p>
          </div>
        </div>

        <div className="buttons">
          <button>Get Them Both</button>
          <div>
            <a href="">
              <span>Terms apply</span>
            </a>
          </div>
        </div>
      </section>

      <section className="blockContainer">
        <div>
          <h3>BUILD THE PLAN THAT IS RIGHT FOR YOU</h3>
          <button>START BUILDING</button>
        </div>
      </section>

      <section className="blockBox">
        <div className="blockBoxText">
          <h4>INCLUDE IN ALL PLANS</h4>
          <h1>All The TV You Love</h1>
          <p>Watch full seasons of exclusive streaming series, current-season episodes, hit movies, Hulu Originals, <span>kids shows, and more</span></p>
        </div>

        <div className="imageLayout">
          <div className="imageDiv">
            <img src={movie1} alt="" width="470" className="imageFrist" />
            <div className="topLeft">
              <span>Past and current Seasons</span>
              <h3>TV Shows</h3>
            </div>
          </div>
          <div className="imageDiv">
            <img src={movie2} alt="" width="470" />
            <div className="topLeft">
              <span>New & Classic</span>
              <h3>Movies</h3>
            </div>
          </div>
          <div className="imageDiv">
            <img src={huluOriginals} alt="" width="470" />
            <div className="topLeft">
              <span>GroundBreaking</span>
              <h3>Hulu Originals</h3>
            </div>
          </div>
          <div className="imageDiv">
            <img src={movie4} alt="" width="470" />
            <div className="topLeft">
              <span>Add-On</span>
              <h3>Premiums</h3>
            </div>
            <p>Premium network add-ons available for an additional cost</p>
          </div>
        </div>

        <div className="sectionText">
          <h4>TRY HULU (WITH ADS) + LIVE TV FREE FOR 3 DAYS</h4>
          <h1>Live TV Makes It Better</h1>
          <p>Get 95+ top channels on Hulu (With Ads) + Live TV with your favorite live sports, news, and events - plus the entire Hulu streaming library. With Unlimited DVR, store Live TV recordings for up to nine months and fast-forward through your DVR content. Includes access to endless entertainment with Disney+ and live sports with ESPN+.</p>
          <button>START YOUR FREE TRIAL</button>
          <p className="small">Hulu (With Ads) + Live TV plan $82.99/mo. after 3-day free trial (if any) unless canceled. Cancel anytime. Regional restrictions, blackouts and Live TV terms apply. Access content from each service separately. Location data required to watch certain content. Offer valid for eligible subscribers only. See details.</p>
          <a href="">
            <span>VIEW CHANNELS IN YOUR AREA →</span>
          </a>
        </div>
      </section>

      <section className="bodyImage" style={{ backgroundImage: `url(${content.imageUrl})`, backgroundSize: 'cover'}}>
        <div className="buttons-container">
          <div className="adsButton">
            <button className="btn" onClick={() => changeContent('liveSports')}>live sports</button>
            <button className="btn" onClick={() => changeContent('breakingNews')}>breaking news</button>
            <button className="btn" onClick={() => changeContent('biggestEvents')}>biggest events</button>
          </div>

          <div className="btnContent" id="contentDisplay">
            <h1 id="contentTitle">{content.title}</h1>
            <p id="contentText">{content.text}</p>

            <div className="circle">
              {content.circleImages.map((imgSrc, index) => (
                <img key={index} src={imgSrc} alt={`Circle logo ${index + 1}`} />
              ))}
            </div>
            <p>
              <small>
                Live TV plan required. Regional restrictions, blackouts, and additional terms apply. <a href="#">See details</a>
              </small>
            </p>
          </div>
        </div>
      </section>

      <section className="blockBoxs">
        <div className="blockOxText">
          <h1>Select Your Plan</h1>
          <p>No hidden fees, equipment rentals, or installation appointments.
            <span>Switch plans or cancel anytime.**</span>
          </p>

      <div className="dropdown">
      <button onClick={toggleDropdown} className="dropbtn">Disney Bundle Duo</button>
      {isOpen && (
        <div className="dropdown-content">
          <a href="#">Hulu</a>
          <a href="#">Disney Bundle Duo</a>
          <a href="#">Disney Bundle Trio</a>
          <a href="#">Disney+, Hulu, Max Bundle</a>
          <a href="#">Hulu + Live TV</a>
        </div>
      )}
    </div>
    <button className="buttons">best value</button>
        </div>

        <div className="bgFlexButton">
          <div className="bgText">
            <img src={imageLogo} alt="" width="150px" className="imageLogo" />
            <h3>Duo Basic.</h3>
            <button className="btnx">$10.99 / MONTH</button>
            <a href="">
              <p>SAVE 44%</p>
            </a>
          </div>

          <div className="bgText">
          <img src={imageLogo} alt="" width="150px" className="imageLogo" />
            <h3>Duo Premium.</h3>
            <button className="btnx">$16.99 / MONTH</button>
            <a href="">
              <p>SAVE 42%</p>
            </a>
          </div>
        </div>

        <div className="table">
          <table>
            <tbody>
              <tr>
                <th>Monthly price. Save up to $14.99/mo.*</th>
                <td><p className="td"> $19.98/mo.</p>$10.99/mo.*</td>
                <td style={{ width: '22%' }}><p className="td">$34.98/mo.</p>$19.99/mo.*</td>
              </tr>
              <tr>
                <th>Subscriptions included in each plan</th>
                <td>Disney+ and Hulu</td>
                <td>Disney+ and Hulu</td>
              </tr>
              <tr>
                <th>Hulu streaming library with tons of episodes <p>and movies</p></th>
                <td className="X"></td>
                <td className="X"></td>
              </tr>
              <tr>
                <th>Endless entertainment with Disney+</th>
                <td className="X"></td>
                <td className="X"></td>
              </tr>
              <tr>
                <th>Most new episodes on Hulu the day after they <p>air†</p></th>
                <td className="X"></td>
                <td className="X"></td>
              </tr>
              <tr>
                <th>Access to award-winning Hulu Originals</th>
                <td className="X"></td>
                <td className="X"></td>
              </tr>
              <tr>
                <th>Watch on your favorite devices, including TV, <p>laptop, phone, or tablet</p></th>
                <td className="X"></td>
                <td className="X"></td>
              </tr>
              <tr>
                <th>No ads in Hulu streaming library</th>
                <td className="Y"></td>
                <td className="X"></td>
              </tr>
              <tr>
                <th>No ads on Disney+</th>
                <td className="Y"></td>
                <td>Ads will be served in select live <p className="p">and linear content</p></td>
              </tr>
              <tr>
                <th>Download and watch on Hulu</th>
                <td className="Y"></td>
                <td className="X"></td>
              </tr>
              <tr>
                <th>Download and watch on Disney+</th>
                <td className="Y"></td>
                <td className="X"></td>
              </tr>
            </tbody>
          </table>
          <p className="paraGraph">
            *Savings compared to regular monthly price of each service. Terms apply.
            **Switches from Live TV to Hulu take effect as of the next billing cycle
            †For current-season shows in the streaming library only
          </p>

          <div id="hiddenContent" className={`hidden-content ${showAddons ? 'show' : ''}`}>
            <h2>Available Add-ons</h2>
            <div>
              <p>Add-ons available at an additional cost.</p>
              <p>Add them up after you sign up for Hulu.</p>
            </div>
            <table className="tab">
              <tbody>
                <tr>
                  <th>Max</th>
                  <td className="X"></td>
                  <td className="X" style={{ width: '22.5%' }}></td>
                </tr>
                <tr>
                  <th>CINEMAX®</th>
                  <td className="X"></td>
                  <td className="X"></td>
                </tr>
                <tr>
                  <th>Paramount+ with SHOWTIME</th>
                  <td className="X"></td>
                  <td className="X"></td>
                </tr>
                <tr>
                  <th>STARZ®</th>
                  <td className="X"></td>
                  <td className="X"></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div>
            <div className="boardlineButton">
              <button id="toggleButton" className="toggle-button" onClick={toggleAddons}>
                <span id="buttonText">{showAddons ? 'Hide Add-on' : 'Show Add-on'}</span>
                <i className={`bx ${showAddons ? 'bx-chevron-up' : 'bx-chevron-down'}`} id="buttonIcon"></i>
              </button>
            </div>
          </div>
        </div>
      </section>



      <footer className="bgWhite">
      <section>
        <div className="gridLayout">
          <ul>
            <li className="title">BROWSE</li>
            <li>Streaming Library</li>
            <li>Live TV</li>
            <li>Live News</li>
            <li>Live Sports</li>
          </ul>
          <ul>
            <li>TV Shows</li>
            <li>Movies</li>
            <li>Originals</li>
            <li>Networks</li>
            <li>Kids</li>
            <li>FX</li>
          </ul>
          <ul>
            <li>Max</li>
            <li>Cinemax</li>
            <li>Paramount+ with SHOWTIME</li>
            <li>STARZ</li>
          </ul>
          <ul>
            <li>Disney Bundle Trio Basic</li>
            <li>Disney Bundle Trio Premium</li>
            <li>Disney Bundle Duo</li>
            <li>Disney+, Hulu, Max Bundle</li>
            <li>Student Discount</li>
          </ul>
          <ul>
            <li className="title">HELP</li>
            <li>Account & Billing</li>
            <li>Plans & Pricing</li>
            <li>Supported Devices</li>
            <li>Accessibility</li>
          </ul>
          <ul>
            <li className="title">ABOUT US</li>
            <li>Shop Hulu</li>
            <li>Press</li>
            <li>Jobs</li>
            <li>Contact</li>
            <li>Guides | What to Watch</li>
          </ul>
        </div>

        <div className="sectionIcons">
          <ul className="icons">
            <li><a href="#"><FontAwesomeIcon icon={faFacebookF} /></a></li>
            <li><a href="#"><FontAwesomeIcon icon={faSquareXTwitter} /></a></li>
            <li><a href="#"><FontAwesomeIcon icon={faYoutube} /></a></li>
            <li><a href="#"><FontAwesomeIcon icon={faInstagram} /></a></li>
          </ul>

          <ul className="footerText">
            <li>© 2024 Hulu, LLC</li>
            <li>Evidon AdChoices About Ads</li>
            <li>Subscriber Agreement</li>
            <li>Privacy Policy</li>
            <li>Do Not Sell or Share My Personal Information</li>
            <li>Your US State Privacy Rights</li>
          </ul>

          <ul className="footerText">
            <li>TV Parental Guidelines</li>
            <li>Sitemap</li>
          </ul>
        </div>
      </section>
    </footer>
   </div>


   
  );
};


export default App;
