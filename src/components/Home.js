import React from "react";
import "../App.css";
import imgurl from "../images/t1.jpeg";
import imgurl1 from "../images/t2.jpeg";
import imgurl2 from "../images/tb.jpeg";
const Home = () => {
  return (
    <div>
      <div
        id="carouselExampleIndicators"
        class="carousel slide"
        data-ride="carousel"
      >
        <ol class="carousel-indicators">
          <li
            data-target="#carouselExampleIndicators"
            data-slide-to="0"
            class="active"
          ></li>
          <li data-target="#carouselExampleIndicators" data-slide-to="1"></li>
          <li data-target="#carouselExampleIndicators" data-slide-to="2"></li>
        </ol>
        <div class="carousel-inner">
          <div class="carousel-item active">
            <img class="d-block w-100 " src={imgurl} alt="First slide" loading="lazy" />
          </div>
          <div class="carousel-item">
            <img class="d-block w-100 " src={imgurl1} alt="Second slide" loading="lazy" />
          </div>
          <div class="carousel-item">
            <img class="d-block w-100" src={imgurl2} alt="Third slide" loading="lazy" />
          </div>
        </div>
        <a
          class="carousel-control-prev"
          href="#carouselExampleIndicators"
          role="button"
          data-slide="prev"
        >
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="sr-only">Previous</span>
        </a>
        <a
          class="carousel-control-next"
          href="#carouselExampleIndicators"
          role="button"
          data-slide="next"
        >
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="sr-only">Next</span>
        </a>
      </div>
    </div>
  );
};

export default Home;
