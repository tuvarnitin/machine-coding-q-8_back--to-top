import { useEffect, useState } from "react";
import "./index.css"

function BackToTop() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggelVisibilty = () => {
            if (window.scrollY > 1000) {
                setIsVisible(true)
            } else {
                setIsVisible(false)
            }
        }
        window.addEventListener('scroll', toggelVisibilty);
        return () => window.removeEventListener("scroll", toggelVisibilty)
    }, []);



    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }
    return (
        <div className="backToTop">
            <h1>Back To Top</h1>

            {[...Array(100)].map((item, ind) => (
                <h1 key={ind}>Heading {ind + 1}</h1>
            ))}

            <div className="container"> 
                {isVisible && <button
                    className="backtotop-btn"
                    onClick={scrollToTop}
                    data-testid="back-to-top-btn"
                >
                    Back to Top
                </button>}
            </div>
        </div>
    );
}
export default BackToTop;
