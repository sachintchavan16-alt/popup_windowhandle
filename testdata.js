const path = require('path');
const { pathToFileURL } = require('url');

class testdata {
  url1 = pathToFileURL(
    path.resolve(__dirname, 'shoppractice_with_validation.html')
  ).href;

  username = 'sachin';
  invuser = '@123#$$$';
}

module.exports = { testdata };