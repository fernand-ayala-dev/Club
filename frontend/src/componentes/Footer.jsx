const Footer = () => {
    const year = new Date().getFullYear();
    return (
        <footer>
            <p> Fernanda Ayala | { year}</p>
        </footer>
    )
}

export default Footer