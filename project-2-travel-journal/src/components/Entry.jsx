/**
 * Challenge: Build out the Entry component and render 1 instance of it
 * to the App
 * 
 * For now, just hard-code in the data, which you can find in
 * japan.md so you don't have to type it all out manually :)
 * 
 * Notes:
 * – Only render 1 instance of this Entry component for now
 * – I've pulled in marker.png for the little map marker icon
 *   that goes next to the location name
 * – The main purpose of this challenge is to show you where our limitations
 *   currently are, so don't worry about the fact that you're hard-coding all
 *   this data into the component.
 */
import MarkerPng from "../assets/marker.png"; 
// static asset import: the png file is imported and can be used as a variable 
// so that vite can optimize it and include it in the build output. 
// This is a common practice in React projects to manage static assets like images, 
// allowing for better performance and easier maintenance.

function Entry(props) {
  return (
    <>
      <article className="journal-entry">
        <div className="main-image-container">
          <img
            className="main-image"
            src={props.entry.img.src}
            alt={props.entry.img.alt}
          />
        </div>
        <div className="info-container">
          <img
            className="marker"
            src={MarkerPng}
            alt="map marker icon"
          />
          <span className="country">{props.entry.country}</span>
          <a href={props.entry.googleMapsLink}>
            View on Google Maps
          </a>
          <h2 className="entry-title">{props.entry.title}</h2>
          <p className="trip-dates">{props.entry.dates}</p>
          <p className="entry-text">
            {props.entry.text}
          </p>
        </div>
      </article>
    </>
  );
}

export default Entry;