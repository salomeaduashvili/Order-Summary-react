import "./Card.css";
export default function Card() {
  return (
    <div className="container">
      <img src="./images/illustration-hero.svg" />
      <div className="content">
        <h1 className="title">Order summary</h1>
        <p className="description">
          You can now listen to millions of songs, audiobooks, and podcasts on
          any device anywhere you like!
        </p>

        <div className="music-container">
          <div className="plan-container">
            <img
              className="imige music"
              src="./images/icon-music.svg"
              alt="musicicon"
            />
            <div className="prices">
              <span className="anual">Annal Plan</span>
              <span className="money">$59.99/year</span>
            </div>
          </div>
          <a
            className="change"
            href="https://open.spotify.com/"
            target="_blank"
          >
            change
          </a>
        </div>

        <button className="Payment">Proceed to Payment</button>
        <p className="Cancel">Cancel Order</p>
      </div>
    </div>
  );
}
