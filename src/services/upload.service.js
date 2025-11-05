'use strict';

const cloudinary = require('../configs/config.cloudinary');

// 1. upload from url image

const uploadImageFromUrl = async () => {
      try {
            const urlImage =
                  'https://agent-app-stg.kai88.fun/images/banners/slot/pragmatic-play.png';
            const folderName = 'product/shopId',
                  newFileName = 'testdemo';
            const result = await cloudinary.uploader.upload(urlImage, {
                  public_id: newFileName,
                  folder: folderName,
            });
            return result;
      } catch (err) {
            console.error('Error upload image');
      }
};
module.exports = { uploadImageFromUrl };
