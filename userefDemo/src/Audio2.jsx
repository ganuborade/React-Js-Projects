import { useRef, useState } from 'react'

const Audio2 = () => {
    let audioRef=useRef(null);

    // let[play,setPlay]=useState(true);

    let [songpath,setSongPath]=useState(null);

    let playSong=()=>
    {
        audioRef.current.play();
    };
    let pauseSong=()=>
    {
        audioRef.current.pause();
    };

    let handleSong=(path)=>
    {
        audioRef.current.src=path;

        setSongPath(path);

        if(songpath === path)
        {
            pauseSong();
            setSongPath(null);
        }else{
           playSong(); 
        }
    };
  return (
     <div>
            <img
                src="../public/image.png"
                alt="Song 1"
                height={300}
                width={200}
                onClick={() => handleSong("/song2.mpeg")}
            />
            <br />
            <img
                src="../public/image.png"
                alt="Song 2"
                height={300}
                width={200}
                onClick={() => handleSong("/song1.mpeg")}
            />
            <audio ref={audioRef} />
        </div>
    );
};

export default Audio2;
