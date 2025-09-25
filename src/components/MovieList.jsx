import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/global.css";
import "./MovieList.css";

// MovieCard Component
const MovieCard = ({ img, title, desc, rating, index }) => {
  const navigate = useNavigate();

  const handleWatch = () => {
    // Odd-indexed movies go to subscription
    if (index % 2 === 0) {
      navigate("/subscription", { state: { movie: title } });
    } else {
      alert(`Playing ${title}... (demo)`); // Even-indexed movies play directly
    }
  };

  return (
    <div className="movie-list-item">
      <img className="movie-list-item-img" src={img} alt={title} />
      <span className="movie-list-item-title">{title}</span>
      <p className="movie-list-item-desc">{desc}</p>
      {rating && <p className="movie-list-item-rating">{rating}</p>}
      <button className="movie-list-item-button" onClick={handleWatch}>
        Watch
      </button>
    </div>
  );
};

// ArrowScroll Component
const ArrowScroll = ({ refId, direction }) => {
  const handleClick = () => {
    const container = document.getElementById(refId);
    if (container) {
      const scrollAmount = 300;
      container.scrollBy({
        left: direction === "right" ? scrollAmount : -scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <i
      className={`fas fa-chevron-${direction}`}
      onClick={handleClick}
      style={{
        position: "absolute",
        top: "50%",
        [direction === "left" ? "left" : "right"]: "5px",
        fontSize: "2rem",
        color: "#fff",
        cursor: "pointer",
        zIndex: 10,
        transform: "translateY(-50%)",
      }}
    ></i>
  );
};

// Category Component
const Category = ({ title, movies, refId }) => (
  <div className="movie-list-container">
    <h1 className="movie-list-title">{title}</h1>
    <div className="movie-list-wrapper" style={{ position: "relative" }}>
      <ArrowScroll refId={refId} direction="left" />
      <ArrowScroll refId={refId} direction="right" />
      <div className="movie-list" id={refId}>
        {movies.map((movie, index) => (
          <MovieCard
            key={index}
            img={movie.img}
            title={movie.title}
            desc={movie.desc}
            rating={movie.rating}
            index={index}
          />
        ))}
      </div>
    </div>
  </div>
);

// MovieList Component
const MovieList = () => {
  return (
    <div id="movies-section">
      {/* NEW RELEASES */}
      <Category
        title="NEW RELEASES"
        refId="newReleasesRef"
        movies={[
          { img: "images/3.jpg", title: "Storm", desc: "A massive storm hits a coastal city, and a group of people struggle to survive.", rating: "★★★⯪☆" },
          { img: "images/2.jpeg", title: "Star Wars", desc: "An epic space opera exploring the battle between the Jedi and the Sith.", rating: "★★★★⯪" },
          { img: "images/4.jpg", title: "1917", desc: "Two young soldiers race against time to deliver a critical message during WWI.", rating: "★★★★☆" },
          { img: "images/5.jpg", title: "Avengers", desc: "Earth’s mightiest heroes must unite to stop Loki and his alien army.", rating: "★★★★☆" },
          { img: "images/6.jpg", title: "Her", desc: "A lonely writer develops a relationship with an advanced operating system.", rating: "★★★★☆" },
        ]}
      />

      {/* ENGLISH WEB SERIES */}
      <Category
        title="ENGLISH WEB SERIES"
        refId="englishWebRef"
        movies={[
          { img: "images/8.jpg", title: "Oblivion", desc: "In a near-future world, a lonely writer develops a connection with an advanced OS.", rating: "★★★★☆" },
          { img: "images/9.jpg", title: "The Hobbit", desc: "Bilbo embarks on an epic adventure with dwarves to reclaim their homeland.", rating: "★★★★☆" },
          { img: "images/10.jpg", title: "Due Date", desc: "A mismatched pair of travelers embarks on a hilarious cross-country road trip.", rating: "★★★⯨☆" },
          { img: "images/11.jpg", title: "Kick-Ass 2", desc: "Kick-Ass returns with a new team to fight bigger villains.", rating: "★★★☆☆" },
          { img: "images/12.jpg", title: "The Emoji Movie", desc: "A multi-expressional emoji embarks on a journey to become normal.", rating: "★★⯨☆☆" },
        ]}
      />

      {/* TELUGU MOVIES */}
      <Category
        title="NEW RELEASES TELUGU FILMS"
        refId="teluguMoviesRef"
        movies={[
          { img: "images/hit3.jpg", title: "Hit3", desc: "A tough cop investigates brutal murders while hiding his own dark secret.", rating: "★★★★★" },
          { img: "images/Court.jpg", title: "Court", desc: "A courtroom drama about a young boy wrongly accused and his lawyer's struggle.", rating: "★★★★★" },
          { img: "images/Paradha.jpg", title: "Paradha", desc: "A young woman challenges old traditions to discover her inner strength.", rating: "★★★⯨☆" },
          { img: "images/Kingdom.jpg", title: "Kingdom", desc: "An action thriller about a police officer on a dangerous mission.", rating: "★★★★☆" },
          { img: "images/littlehearts.jpg", title: "Little Hearts", desc: "A light-hearted comedy about Akhil’s journey to win Khatyayani’s heart.", rating: "★★★⯨☆" },
        ]}
      />

      {/* WEB SERIES TELUGU */}
      <Category
        title="WEB SERIES TELUGU"
        refId="webTeluguRef"
        movies={[
          { img: "images/telgumedium.jpg", title: "Telugu Medium", desc: "Fresh and light web series with natural acting and relatable moments.", rating: "★★★★★" },
          { img: "images/softwaredeveloper.jpg", title: "Software Developer", desc: "A young man's love and the sacrifices he makes. Emotional and heartfelt.", rating: "★★★⯨☆" },
          { img: "images/lovebirds.jpg", title: "Love Birds", desc: "A young couple explores love, challenges, and emotional moments.", rating: "★★★⯨☆" },
          { img: "images/backbenchers.jpeg", title: "Back Benchers", desc: "A group of friends and their fun school and college moments.", rating: "★★★★★" },
          { img: "images/dearkavya.jpg", title: "Dear Kavya", desc: "A young couple handling love and priorities in life. Emotional journey.", rating: "★★★★★" },
        ]}
      />

      {/* HORROR MOVIES */}
      <Category
        title="HORROR MOVIES"
        refId="horrorMoviesRef"
        movies={[
          { img: "images/papa.jpg", title: "Papa", desc: "College sweethearts face an unplanned pregnancy, tearing them apart.", rating: "★★★★★" },
          { img: "images/rakshasi.jpg", title: "Rakshasi", desc: "A family moves into a remote house with a terrifying past.", rating: "★★★⯨☆" },
          { img: "images/kawach.jpg", title: "Kawach", desc: "Obsessed spirit returns from the dead and possesses Paridhi’s body.", rating: "★★★⯨☆" },
          { img: "images/karma.jpg", title: "Karma", desc: "Six individuals entangled in a web of deceit, vengeance, and moral reckoning.", rating: "★★★★★" },
          { img: "images/theconjugirng2.jpg", title: "The Conjuring 2", desc: "The Perron family experiences terrifying paranormal activity.", rating: "★★★★★" },
        ]}
      />

      {/* ANIME */}
      <Category
        title="ANIME"
        refId="animeRef"
        movies={[
          { img: "images/demonslayer.jpg", title: "Demon Slayer", desc: "A young boy fights demons to save his sister and avenge his family.", rating: "★★★★★" },
          { img: "images/naruto.jpg", title: "Naruto", desc: "A determined ninja strives to become the strongest leader of his village.", rating: "★★★⯨☆" },
          { img: "images/atackontitan.jpg", title: "Attack on Titan", desc: "Humanity battles giant humanoid Titans to survive.", rating: "★★★⯨☆" },
          { img: "images/jujuto.jpg", title: "Jujutsu Kaisen", desc: "A student joins a secret school to fight curses using powerful sorcery.", rating: "★★★★★" },
          { img: "images/drstone.jpg", title: "Dr. Stone", desc: "A genius revives civilization using science after humanity turns to stone.", rating: "★★★★★" },
        ]}
      />

      {/* KDRAMAS */}
      <Category
        title="KDRAMAS"
        refId="kdramasRef"
        movies={[
          { img: "images/destinedwithu.jpg", title: "Destined With You", desc: "A couple discovers fate has mysteriously linked their lives.", rating: "★★★★★" },
          { img: "images/strongwoman.jpg", title: "Strong Woman Do Bong Soon", desc: "A woman with super strength becomes a bodyguard.", rating: "★★★⯨☆" },
          { img: "images/lawschool.jpg", title: "Law School", desc: "Students and professors face intense legal battles and mysteries.", rating: "★★★⯨☆" },
          { img: "images/whatswrong.jpg", title: "What’s Wrong With Secretary Kim", desc: "A perfectionist boss tries to keep his skilled secretary from leaving.", rating: "★★★★★" },
          { img: "images/drromantic.jpg", title: "Dr. Romantic", desc: "A genius doctor mentors young physicians in a rural hospital.", rating: "★★★★★" },
        ]}
      />
      {/* CHINESE SERIES WITH ENGLISH SUBTITLES */}
<Category
  title="CHINESE SERIES WITH ENGLISH SUBTITLES"
  refId="chineseSeriesRef"
  movies={[
    { img: "images/hiddenlove.jpg", title: "Hidden Love", desc: "Sang Zhi develops a crush on Duan Jiaxu, her brother’s friend.", rating: "★★★★★" },
    { img: "images/goahead.jpg", title: "Go Ahead", desc: "Three children from broken families live together though not related by blood.", rating: "★★★⯨☆" },
    { img: "images/fallingintoyoursmile.jpg", title: "Falling into your Smile", desc: "Tong Yao joins the esports team ZGDX, overcomes challenges, and falls in love.", rating: "★★★⯨☆" },
    { img: "images/putyourheadonmyshoulder.jpg", title: "Put your Head on My Shoulder", desc: "Gu Wei and Sheng Xiao navigate high school life, friendship, and romance.", rating: "★★★★★" },
    { img: "images/mygfisanalien.jpg", title: "My GirlFriend is an Alien", desc: "A human falls in love with an alien girl and navigates humorous differences.", rating: "★★★★★" },
  ]}
/>

    </div>
  );
};

export default MovieList;
