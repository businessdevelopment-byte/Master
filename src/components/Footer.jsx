import React from 'react';

const Footer = ({ fullWidth }) => {
    return (
        <footer className={`fixed bottom-0 left-0 ${fullWidth ? '' : 'lg:left-56'} right-0 py-2 border-t border-gray-200 bg-white shadow-sm z-50`}>
            <div className="max-w-7xl mx-auto px-4 text-center">
                <p className="text-xs md:text-sm font-medium text-gray-600">
                    Powered By <a 
                        href="https://www.botivate.in" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sky-600 hover:text-sky-700 font-bold hover:underline transition-all"
                    >
                        Botivate
                    </a>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
