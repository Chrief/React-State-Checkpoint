import React, { Component } from "react";
import Salah from "./assets/Salah.jpeg";
class App extends Component {
  // Step 3: create the state
  state = {
    person: {
      fullName: "Mohamed Salah",
      bio: "Egyptian forward Mohamed Salah plays for Liverpool and the Egypt national team. He started his career at El Mokawloon in 2010, later playing for Basel, Chelsea, Fiorentina, and Roma before joining Liverpool in 2017. Known for his speed, dribbling, and finishing, he’s won numerous awards.",
      imgSrc: Salah,
      profession: "Footballer",
    },
    shows: false, // this will control whether we show the profile or not
    mountedTime: 0, // for counting seconds since the component mounted
  };

  // Step 5: lifecycle method to count seconds
  componentDidMount() {
    // setInterval runs a function every 1000ms = 1 second
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        mountedTime: prevState.mountedTime + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    // Always clear the timer to prevent memory leaks
    clearInterval(this.timer);
  }

  // Step 4: create a toggle function
  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { person, shows, mountedTime } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>React Class Component Checkpoint</h1>

        {/* Toggle button */}
        <button
          onClick={this.toggleShow}
          style={{ padding: "10px", margin: "10px" }}
        >
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {/* Show profile if 'shows' is true */}
        {shows && (
          <div
            style={{
              border: "1px solid gray",
              padding: "20px",
              borderRadius: "10px",
              display: "inline-block",
            }}
          >
            <img
              src={person.imgSrc}
              alt="profile"
              style={{ width: "150px", borderRadius: "50%" }}
            />
            <h2>{person.fullName}</h2>
            <h4>{person.profession}</h4>
            <p>{person.bio}</p>
          </div>
        )}

        {/* Time since component mounted */}
        <h3>Time since mounted: {mountedTime} seconds</h3>
      </div>
    );
  }
}

export default App;
