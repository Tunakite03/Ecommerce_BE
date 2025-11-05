'use strict';

const { SuccessResponse } = require('../core/success.response');
const { uploadImageFromUrl } = require('../services/upload.service');

class UPLOADCONTROLLER {
      uploadImageFromUrl = async (req, res, next) => {
            new SuccessResponse({
                  message: 'Upload image success',
                  metaData: await uploadImageFromUrl(),
            }).send(res);
      };
}

module.exports = new UPLOADCONTROLLER();
