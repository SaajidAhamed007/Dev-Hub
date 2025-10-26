'use client';

const ExploreBtn = () => {
  return (
    <button type="button" id="explore-btn" className="mt-7 mx-auto" onClick={() => console.log("Explore")}>
        <a href="#events">
            Explore Events
        </a>
    </button>
  )
}

export default ExploreBtn
