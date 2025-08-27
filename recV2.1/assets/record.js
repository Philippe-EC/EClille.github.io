function start_video_Recording() {
   //Pour stocker les médias enregistrés
   let chunks = [];
   const startBtn=document.getElementById("video_st");
   const endBtn=document.getElementById("video_en");
   
   //Accédez à la cam et au micro
   navigator.mediaDevices.getUserMedia({audio: true, video: true})
   .then((mediaStreamObj) => {
   
      //Créer une nouvelle instance MediaRecorder
      const medRec =new MediaRecorder(mediaStreamObj);
      window.mediaStream = mediaStreamObj;
      window.mediaRecorder = medRec;
      medRec.start();
      
      //Lorsque les données enregistrées sont disponibles, poussez-les dans la zone chunkArr
      medRec.ondataavailable = (e) => {
         chunks.push(e.data);
      };
      
      //Arrêter l'enregistrement vidéo
      medRec.onstop = () => {
         const blobFile = new Blob(chunks, { type:"video/mp4" });chunks = [];
      
         //Créer un élément vidéo et stocker le média enregistré
         const recMediaFile = document.createElement("video");
         recMediaFile.controls = true;
         const RecUrl = URL.createObjectURL(blobFile);
         
         //Conserver l'URL enregistrée comme source
         recMediaFile.src = RecUrl;
         document.getElementById(`vid-recorder`).append(recMediaFile);
      };
      document.getElementById("vidBox").srcObject = mediaStreamObj;
      startBtn.disabled = true;
      endBtn.disabled = false;
   });
}

function stop_Recording(end, start) {
   //Arrêter toutes les pistes
   window.mediaRecorder.stop();
   window.mediaStream.getTracks() .forEach((track) => {track.stop();});
      //disable the stop button and enable the start button
      end.disabled = true;
      start.disabled = false;
}
