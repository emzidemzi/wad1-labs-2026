// Start Controller
// Responsible for making the apps homepage

'use strict';  // forcer js rules (eg. variables have to be declared before they are stored)

const start = {
  createView(request, response) {
    logger.info("Start page loading!");
    response.send('Welcome to the Playlist app!');   
  },
};


export default start;  //exporting so it can be used by other files
