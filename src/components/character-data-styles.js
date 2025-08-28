import {css} from 'lit-element';

export default css`
    :host {
        display: flex;
        flex-direction: column;
        align-items: center;
        border: 1px solid #ccc;
        padding: 1rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        margin: 1rem;
        width: 200px;
        text-align: center;
    }
    img {
        width: 150px;
        height: 150px;
        border-radius: 50%;
        object-fit: cover;
        margin-bottom: 0.5rem;
    }
    h3 {
        margin: 0.5rem 0;
        font-size: 1.25rem;
    }
    p {
        margin: 0.25rem 0;
        color: #555;
    }   
`;