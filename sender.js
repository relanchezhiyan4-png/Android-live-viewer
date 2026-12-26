
     style.css 
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background: #101827;
    color: white;
    font-family: Arial, sans-serif;
}

header {
    background: #182438;
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

#status {
    color: #ff6464;
}

main {
    max-width: 950px;
    margin: 40px auto;
    padding: 20px;
}

.viewer, .device {
    background: #1b293d;
    padding: 25px;
    border-radius: 12px;
    margin-bottom: 25px;
}

.screen {
    height: 400px;
    background: #080d16;
    border: 2px solid #34445b;
    border-radius: 10px;
    margin: 20px 0;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    overflow: hidden;
}

video {
    width: 100%;
    height: 100%;
    object-fit: contain;
}

#placeholder {
    position: absolute;
    color: #aab5c5;
}

.controls {
    display: flex;
    gap: 15px;
}

button {
    padding: 12px 25px;
    border: none;
    border-radius: 7px;
    cursor: pointer;
    background: #2878e8;
    color: white;
    font-size: 15px;
}

#stopBtn {
    background: #d94343;
}

button:hover {
    opacity: 0.85;
}

.device p {
    margin-top: 15px;
    color: #bdc8d8;
}
