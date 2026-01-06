import React, { useState, useEffect, useRef } from 'react'
import './RandomQuote.css'
import reload from '../Assets/reload.png'

const RandomQuote = () => {
    
    const allQuotes = useRef([]);

    const [quote, setQuote] = useState({
        text: "Difficulties increase the nearer we get to the goal",
        author: "Johann Wolfgang von Goethe",
    });

    
    useEffect(() => {
        async function loadQuotes() {
            try {
                const response = await fetch("https://corsproxy.io/?https://type.fit/api/quotes");
                const data = await response.json();
                allQuotes.current = data; 
            } catch (error) {
                console.error("Error loading quotes:", error);
            }
        }
        loadQuotes();
    }, []); 

    const random = () => {
    
        if (allQuotes.current.length > 0) {
            const select = allQuotes.current[Math.floor(Math.random() * allQuotes.current.length)];
            
        


            setQuote({
                text: select.text,
                author: select.author?.split(',')[0] || "Unknown Author"
            });
        }
    }

    return (
        <div className='container'>
            <div className="quote">{quote.text}</div>
            <div>
                <div className="line"></div>
                <div className="bottom">
                    <div className="author">- {quote.author}</div>
                    <div className="icons">
                        <img 
                            src={reload} 
                            onClick={random} 
                            alt="Reload" 
                            style={{ cursor: 'pointer' }} 
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RandomQuote;