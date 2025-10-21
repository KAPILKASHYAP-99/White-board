import React, { useEffect } from 'react'
import { ZegoSuperBoardManager } from 'zego-superboard-web';
import {ZegoExpressEngine} from 'zego-express-engine-webrtc'
function App (){

const appID=1677468215
const userID="kapil"
const roomID="5642"
const userName="kapil"
const token="04AAAAAGj4pDMADLi/Zg5omtSEiJjjKwCwTtUwMJGJpyIFiGEbteR96tGQVDcq8P0qK9Ym00bWXDdc+mXD7DKZ15d20jrfpQx5M9fLRL3Hqs0CDNE52vD4G0Q97hjfTrGbE7C8lMTne0J26VOhQuPG9xGXik6rQWAelnC0Yd+yQv3IxnkUlr9jjdXoLiN3sCWFLw2gc7f1NMV8ovtN2AlLWdAKftqaJ48I7iTo0O3qAcIeZlm5nROngdCmh57EKY3CbSGBnb/WWP0B"
const server="wss://webliveroom1677468215-api.coolzcloud.com/ws"

const zg = new ZegoExpressEngine(appID, server);
const zegoSuperBoard = ZegoSuperBoardManager.getInstance();
const initBoard=async ()=>{
  await zegoSuperBoard.init(zg, {
    parentDomID: 'parentDomID', // D of the parent container to be mounted to.
    appID, // The AppID you get.
    userID, // User-defined ID
    token // The Token you get that used for validating the user identity.
});
await zg.loginRoom(roomID, token, {userID, userName}, {userUpdate: true});
await zegoSuperBoard.createWhiteboardView({
    name: 'Virtual Board', // Whiteboard name
    perPageWidth: 1600, // Width of each whiteboard page
    perPageHeight: 900, // Height of each whiteboard page
    pageCount:1 // Page count of a whiteboard
});

}

useEffect(()=> {
  if(zegoSuperBoard){
    initBoard()

  }

},[zegoSuperBoard])
  return (
    <div className='h-[100vh] bg-black w-full'>
     
     <div id="parentDomID" className='w-full h-full'></div>
      
    </div>
  )
}

export default App
