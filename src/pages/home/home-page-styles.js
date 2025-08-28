import { css } from 'lit-element';

export default css`
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    background-color: #061B2B;
    color: #F2F3F4;
  }

  header img {
    width: 200px;
  }
    
  h1 {
    text-align: center;
    margin: 20px 0;
  }
  button {
    display: block;
    margin: 0 auto 20px auto;
    padding: 10px 20px;
  }
  .characters-container {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px;
    padding: 20px;
  }

  /* Modal */
  .modal {
    position: fixed;
    z-index: 100;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .modal-content {
    background-color: #fff;
    padding: 20px;
    border-radius: 12px;
    width: 350px;
    max-width: 90%;
    box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    text-align: center;
    position: relative;
    animation: fadeIn 0.3s ease;
  }
  .modal-content img {
    width: 150px;
    border-radius: 50%;
    margin-bottom: 10px;
  }
  .modal-content h2 {
    margin: 10px 0;
  }
  .modal-content p {
    margin: 5px 0;
    color: #444;
  }
  .close {
    position: absolute;
    top: 8px;
    right: 12px;
    font-size: 24px;
    cursor: pointer;
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: scale(0.9);}
    to { opacity: 1; transform: scale(1);}
  }
`;
