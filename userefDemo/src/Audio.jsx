import { useRef, useState } from 'react'

const Audio = () => {
    let audioRef=useRef(null);

    let[play,setPlay]=useState(true);

    let playSong=()=>
    {
        audioRef.current.play();
    };
    let pauseSong=()=>
    {
        audioRef.current.pause();
    };

    let handleSongPlay=()=>
    {
        setPlay(!play)
        if( play)
        {
            playSong();

        }else{
            pauseSong();
        }
    };
  return (
    <div>
        <img src="../public/image.png" alt="Img"  height={300} width={200}/>
        <br/>
        
      <audio ref={audioRef} src='../public/song2.mpeg'/>
      <button onClick={handleSongPlay}>{play?"Play":"Pause"}</button>
    </div>
  );
};

export default Audio;
