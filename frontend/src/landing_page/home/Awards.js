import React from 'react';

function Awards() {
    return (  
        <div className='container mt-5'>
            <div className='row'>
                <div className='col-6 p-5'>
                    <img src="media/images/largestBroker.svg" alt="Largest Broker" />
                </div>
                <div className='col-6 p-5 mt-3'>
                    <h1>Largest stock broker In India</h1>
                    <p className='mb-5'> 2+ million TradeFlow clients contribute to over 15% of all retail
                        order volumes in India daily by trading and investing in:</p>
                    <div className='row'>
                        <div className='col-6  mb-4'>
                            <ul className="small">
                                <li>
                                    <p>Future and Options</p>
                                </li>
                                <li>
                                    <p>Commodity derivatives</p>
                                </li>
                                <li>
                                    <p>Currency derivatives</p>
                                </li>
                            </ul>
                        </div>
                        <div className='col-6'>
                            <ul className="small">
                                <li>
                                    <p>Stocks & IPOs</p>
                                </li>
                                <li>
                                    <p>Direct mutual funds</p>
                                </li>
                                <li>
                                    <p>Bonds and Govt. Securities</p>
                                </li>
                            </ul>
                        </div>
                        <img src="media/images/pressLogos.png" alt="Press Logos" style={{width:"90%"}}/>
                    </div>

                </div>

            </div>
        </div>
    );
}

export default Awards;