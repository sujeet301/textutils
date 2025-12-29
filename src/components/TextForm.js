import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("");

  const handleupClick = () => {
    // console.log("Uppercase was clicked"+ text);
    let newText = text.toUpperCase();

    setText(newText);
     props.showAlert(text.length > 0 ? "Converted to Uppercase!" : "Enter some text first", text.length > 0 ? "success" : "warning");    
  };

  const handleonchange = (event) => {
    // console.log("On change" );
    setText(event.target.value);

  };

  const handlelowClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert(text.length > 0 ? "Converted to Lowercase!" : "Enter some text first", text.length > 0 ? "success" : "warning");
  };

  const handleclearClick = () => {
    let newText = '';
    setText(newText);
    props.showAlert("Text Cleared!" , "success" );
  };

  const handlecapClick = () => {
    let newText = text.split(" ").map((word) => {
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    }).join(" ");
    setText(newText);
    props.showAlert(text.length > 0 ? "Converted to Capitalize Case!" : "Enter some text first", text.length > 0 ? "success" : "warning");
  };

    const handleCopy = () => {
        navigator.clipboard.writeText(text); 
        props.showAlert(text.length > 0 ? "Copied to Clipboard!" : "Enter some text first", text.length > 0 ? "success" : "warning");

    }

    
    const handleExtraSpaces = () => {
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "));
       props.showAlert(text.length > 0 ? "Extra spaces removed!" : "Enter some text first", text.length > 0 ? "success" : "warning");
    }



  return (
    <div className="container my-4 " style={{color: props.mode==='dark'?'white':'#042743'}}>
      <div className="container">
        <h1>{props.heading}</h1>
        <div className="mb-3">
          <textarea
            className="form-control"
            id="mybox"
            value={text}
            onChange={handleonchange}
            rows="8"
            style={{backgroundColor: props.mode==='dark'?'#889299ff':'white', color: props.mode==='dark'?'white':'#042743'}}
          ></textarea>
        </div>
        <button className="btn btn-primary mx-1" onClick={handleupClick}>
          Convert to Uppercase
        </button>
        <button className="btn btn-primary mx-1" onClick={handlelowClick}>
          Convert to Lowercase
        </button>
        <button className="btn btn-primary mx-1" onClick={handlecapClick}>
          Convert to Capitalize Case
        </button>
        <button className="btn btn-primary mx-1" onClick={handleCopy}>
          Copy Text
        </button>
        <button className="btn btn-primary mx-1" onClick={handleExtraSpaces}>
          Remove Extra Spaces
        </button>
        



        <button className="btn btn-danger mx-3" onClick={handleclearClick}>
          Clear Text
        </button>

      </div>

      <div className="container my-3">
        <h2>Your text summary</h2>
        <p>
          {text.split(" ").length} words and {text.length} characters
        </p>
        <p>{0.008 * text.split(" ").length} Minutes read</p>

        <h2>Preview</h2>
        <p>{text.length > 0 ? text : "Enter some text in the textarea to preview"}</p>
      </div>
    </div>
  );
}
