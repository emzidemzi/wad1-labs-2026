// EX 1 - About Controller
// Responsible for making about page

'use strict';  // forcer js rules (eg. variables have to be declared before they are stored)

const about = {
  createView(request, response) {
    logger.info("About page loading!");
    response.send('About the Playlist app');   
  },
};

export default about;  
