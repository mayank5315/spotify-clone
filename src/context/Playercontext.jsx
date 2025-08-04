import { createContext, useEffect, useRef, useState } from "react";
import { songsData } from "../assets/assets";

export const playercontext = createContext(); // keep lowercase as you are using it

export const PlayerContextProvider = (props) => {
  const audioref = useRef();
  const seekbg = useRef();
  const seekbar = useRef();

  const [track, settrack] = useState(songsData[0]);
  const [playstatus, setplaystatus] = useState(false);
  const [time, settime] = useState({
    currentTime: {
      second: 0,
      minute: 0,
    },
    totalTime: {
      second: 0,
      minute: 0,
    },
  });

  const play = () => {
    audioref.current.play();
    setplaystatus(true);
  };

  const pause = () => {
    audioref.current.pause();
    setplaystatus(false);
  };

  const playwithid = async (id) => {
    await settrack(songsData[id]);
    await audioref.current.play();
    setplaystatus(true);
  };

  const previous = async () => {
    if (track.id > 0) {
      await settrack(songsData[track.id - 1]);
      await audioref.current.play();
      setplaystatus(true);
    }
  };

  const next = async () => {
    if (track.id < songsData.length - 1) {
      await settrack(songsData[track.id + 1]);
      await audioref.current.play();
      setplaystatus(true);
    }
  };

 const seeksong = async (e) => {
  const seekWidth = seekbg.current.offsetWidth;
  const clickedOffset = e.nativeEvent.offsetX;
  audioref.current.currentTime = (clickedOffset / seekWidth) * audioref.current.duration;
};


  useEffect(() => {
    const interval = setTimeout(() => {
      audioref.current.ontimeupdate = () => {
        const current = audioref.current.currentTime;
        const duration = audioref.current.duration;

        if (seekbar.current && duration) {
          seekbar.current.style.width = (
  (audioref.current.currentTime / audioref.current.duration) * 100
) + "%";

        }

        settime({
          currentTime: {
            second: Math.floor(current % 60),
            minute: Math.floor(current / 60),
          },
          totalTime: {
            second: Math.floor(duration % 60),
            minute: Math.floor(duration / 60),
          },
        });
      };
    }, 1000);

    return () => clearTimeout(interval);
  }, []);

  const contextValue = {
    audioref,
    seekbg,
    seekbar,
    track,
    settrack,
    playstatus,
    setplaystatus,
    time,
    settime,
    play,
    pause,
    playwithid,
    previous,
    next,
    seeksong,
  };

  return (
    <playercontext.Provider value={contextValue}>
      {props.children}
    </playercontext.Provider>
  );
};
