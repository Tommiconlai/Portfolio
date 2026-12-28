import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

// A ogni cambio pagina torna in cima e porta il focus su <main>:
// gli screen reader annunciano la pagina nuova e il Tab riparte da lì.
function ScrollToTop() {
    const { pathname } = useLocation();
    const shown = useRef(pathname);

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        if (shown.current !== pathname) document.querySelector('main')?.focus({ preventScroll: true });
        shown.current = pathname;
    }, [pathname]);

    return null;
}

export default ScrollToTop;
