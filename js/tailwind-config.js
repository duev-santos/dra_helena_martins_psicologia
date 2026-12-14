tailwind.config = {
    theme: {
        extend: {
            colors: {
                cream: '#FAF8F5',
                sand: '#EFECE6',
                serene: '#B9D4DF',
                sereneDark: '#9EC1CF',
                sage: '#B9D4B4',
                sageLight: '#DCEAD9',
                espresso: '#2D2622',
                espressoLight: '#5C524C',
                terracotta: '#C89B84'
            },
            fontFamily: {
                serif: ['"Instrument Serif"', 'Georgia', 'serif'],
                sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                script: ['"Caveat"', 'cursive'],
            },
            animation: {
                'spin-slow': 'spin 22s linear infinite',
                'marquee': 'marquee 28s linear infinite',
                'fade-in': 'fadeIn 0.45s ease-out forwards',
            },
            keyframes: {
                marquee: {
                    '0%': { transform: 'translateX(0%)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(8px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                }
            }
        }
    }
}
