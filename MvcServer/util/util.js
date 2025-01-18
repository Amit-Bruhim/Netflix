const fs = require("fs");

// function that add a photo to the local data
const write64File= (fileName, data, suffix)=> {
  try {
    // get the photo
    let [header, base64File] = data.split(/;base64,/);
    // write the photo to the local data
    fs.writeFileSync(`./users_photos/${fileName}.${suffix}`, base64File, {encoding: "base64",});
    // return the path
    return fileName + "." + suffix;
  } catch (err) {
    return null;
  }
}

module.exports = {write64File}