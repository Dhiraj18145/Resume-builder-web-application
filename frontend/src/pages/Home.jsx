import { Link } from "react-router-dom";

function Home() {
  return (
    // <div className="home-page">
    //   <div className="home-card">
    //     <h1 className="home-title">Resume Builder Web Application</h1>
    //     <p className="home-subtitle">
    //       Create, preview, download and share professional resumes.
    //     </p>
    //     <Link to="/builder" className="start-btn">
    //       Start Building
    //     </Link>
    //   </div>
    // </div>

    <section className="hero">

  <div className="hero-content">

    <h1 className="home-title">
  Resume Builder Web Application
</h1>

    <p>
      Create, manage, preview and download professional resumes
      with a modern cloud-based platform.
    </p>

    <Link to="/builder" className="hero-btn">
      Start Building
    </Link>

  </div>

</section>
  );
}

export default Home;
