const authenticationV2 = asyncHandler(async (req, res, next) => {
    let userid = req.headers.userid;
    if (!userid) return res.status(404).JSON('ez');
    const keyStore = await db.tb_token.findOne({
      where: {
        userid: userid,
      },
    });
    if (!keyStore) return res.status(404).JSON('ez');
  
    userid = parseInt(userid);
    if (req.headers.refreshtoken) {
      try {
        const refreshToken = req.headers.refreshtoken;
        const decodeUser = verifyJWT(refreshToken, keyStore.privateKey);
        if (userid !== decodeUser.id) return res.status(404).JSON('ez');
        req.keyStore = keyStore;
        req.user = decodeUser;
        req.refreshtoken = refreshToken;
        next();
      } catch (error) {
        console.log(error);
        return;
      }
    }
  
    const accessToken = req.headers.accesstoken;
    if (!accessToken) return res.status(404).JSON('ez');
    try {
      const decodeUser = verifyJWT(accessToken, 'keyStore.publicKey', (err) => {
        if (err) console.log('huhuhuhu');
        return res.status(404).json({message: 'ez'});
      });
      if (userid !== decodeUser.id || decodeUser === undefined)
        return res.status(404).JSON('ez');
      req.keyStore = keyStore;
      req.user = decodeUser;
      // req.accesstoken = accessToken;
      next();
    } catch (error) {
      console.log(error);
      // return
    }
  });