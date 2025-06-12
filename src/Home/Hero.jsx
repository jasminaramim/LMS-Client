import React from 'react';

const Hero = () => {
    return (
        <section className="bg-purple-100/50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Video Section */}
                <div className="rounded-lg overflow-hidden shadow-lg">
                    <iframe
                        width="100%"
                        height="315"
                        src="https://www.youtube.com/embed/dQw4w9WgXcQ" // Replace with your YouTube video ID
                        title="YouTube video"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>

                {/* Info Section */}
                <div className="space-y-4">
                    <h1 className="text-3xl font-bold text-gray-900">Master Tech Skills in 2025</h1>
                    <p className="text-gray-600">
                        Learn modern web development, app development, and more from industry experts. Gain hands-on experience with cutting-edge technologies to build your career.
                    </p>
                    <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                            <p className="text-lg font-semibold text-purple-600">300+</p>
                            <p className="text-gray-500">Lessons</p>
                        </div>
                        <div>
                            <p className="text-lg font-semibold text-purple-600">25,000+</p>
                            <p className="text-gray-500">Students</p>
                        </div>
                        <div>
                            <p className="text-lg font-semibold text-purple-600">4.8/5</p>
                            <p className="text-gray-500">Rating</p>
                        </div>
                    </div>
                    <a href="#" className="inline-block bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700 transition-colors">
                        Start Learning Now
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;