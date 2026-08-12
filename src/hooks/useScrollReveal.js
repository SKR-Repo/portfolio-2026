import { useEffect, useState, useRef } from "react";

export const useScrollReveal = (options = {}) => {
    const {
        thereshold = 0.1,
        rootMargin = '0px',
    } = options;

    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(element);
                }
            },
            {
                thereshold,
                rootMargin,
            }
        );

        observer.observe(element);

        return () => {
            if (element) {
                observer.unobserve(element);
            }
        };
    }, [thereshold, rootMargin]);   

    return {ref, isVisible}
        
};
