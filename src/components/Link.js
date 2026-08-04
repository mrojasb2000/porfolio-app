import './Link.css'

function Link({ url, title }) {
    return (
        <a className='' href={url} target='_blank' rel='noopener noreferrer'>{title}</a>
    );
};

export default Link;