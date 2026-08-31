import React from 'react';
import {useNavigate} from 'react-router-dom'

const PreviousPage= () => {
    const navigate=useNavigate();
    return(
        <button className="btn btn-success me-3" onClick={()=> navigate(-1)}>
                            <i className="fas fa-check me-2"></i> Got It
                        </button>

    )
}

const UserGuideline = () => {
    return (
        <div className="container my-5">
            <div className="card shadow-lg">
                <div className="card-header bg-primary text-white">
                    <h1 className="text-center">User Guidelines</h1>
                </div>
                <div className="card-body">
                    <div className="mb-4">
                        <h3 className="text-secondary">
                            <i className="fas fa-book-open me-2"></i> Introduction
                        </h3>
                        <p className="text-muted">
                            Welcome to our platform! This guide will help you understand how to use the features effectively and make the most out of your experience.
                        </p>
                    </div>

                    <div className="mb-4">
                        <h3 className="text-secondary">
                            <i className="fas fa-user-circle me-2"></i> Account Setup
                        </h3>
                        <ol className="list-group list-group-numbered">
                            <li className="list-group-item">
                                Go to the <b>Sign Up</b> page and create an account.
                            </li>
                            <li className="list-group-item">
                                Verify your email address using the link sent to your inbox.
                            </li>
                            <li className="list-group-item">
                                Complete your profile by adding personal details and a profile picture.
                            </li>
                        </ol>
                    </div>

                    <div className="mb-4">
                        <h3 className="text-secondary">
                            <i className="fas fa-cogs me-2"></i> Platform Features
                        </h3>
                        <ul className="list-group">
                            <li className="list-group-item">
                                <i className="fas fa-search me-2 text-primary"></i> Use the search bar to find content quickly.
                            </li>
                            <li className="list-group-item">
                                <i className="fas fa-comments me-2 text-primary"></i> Engage with others by leaving comments or feedback.
                            </li>
                            <li className="list-group-item">
                                <i className="fas fa-bell me-2 text-primary"></i> Enable notifications to stay updated.
                            </li>
                        </ul>
                    </div>

                    <div className="mb-4">
                        <h3 className="text-secondary">
                            <i className="fas fa-exclamation-circle me-2"></i> Important Notes
                        </h3>
                        <p className="text-muted">
                            Please ensure to adhere to our community guidelines. Report any inappropriate content or behavior to our support team.
                        </p>
                    </div>

                    <div className="text-center mt-4">
                        <PreviousPage />
                        <button className="btn btn-outline-secondary">
                            <i className="fas fa-question-circle me-2"></i> Need Help?
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserGuideline;
