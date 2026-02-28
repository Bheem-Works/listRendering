import React from "react";

function YoutubeList() {
  const YoutubeVideoList = [
    {
      id: 1,
      title: "mr beast has donated 100 million dollars to a poor country",
      views: 100000,
      date: "2026/02/28",
    },
    {
      id: 2,
      title: "Gaming becoming more popular now a days",
      views: 2000,
      date: "2026/02/28",
    },
    {
      id: 3,
      title: "The puri shop in India",
      views: 1000,
      date: "2026/02/28",
    },
  ];

  const renderYoutubeList = YoutubeVideoList.map((yt) => {
    return (
      <>
        <div key={yt.id}>
          <p>Key {yt.id} </p>
          <p>Title : {yt.title}</p>
          <p>Views : {yt.views}</p>
          <p>Date : {yt.date}</p>

          <p>Video Status : </p>
          {yt.views >= 2000 ? (
            <h2>Viral - fire emoji</h2>
          ) : (
            <h2>Not viral - water emoji</h2>
          )}
        </div>
      </>
    );
  });
  return (
    <>
      <div>
        <p>Hello this is the youtube List </p>
        {renderYoutubeList}
      </div>
    </>
  );
}

export default YoutubeList;
