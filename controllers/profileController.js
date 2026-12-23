const Profile = require("../models/profileModel");

function getAll(req, res) {
  const profiles = Profile.getAll();

  return res.status(200).json(profiles);
}


function getOne(req, res) {
  const id = Number(req.params.id);

  const profile = Profile.getById(id);

  if (!profile) {
    return res.status(404).json({
      error: "Profile not found"
    });
  }

  return res.status(200).json(profile);
}

function create(req, res) {
  const profile = Profile.create(req.body);

  return res.status(201).json(profile);
}


function update(req, res) {
  const id = Number(req.params.id);

  const profile = Profile.update(id, req.body);

  if (!profile) {
    return res.status(404).json({
      error: "Profile not found"
    });
  }

  return res.status(200).json(profile);
}


function remove(req, res) {
  const id = Number(req.params.id);

  const profile = Profile.remove(id);

  if (!profile) {
    return res.status(404).json({
      error: "Profile not found"
    });
  }

  return res.status(200).json({
    message: "Profile deleted",
    profile: profile
  });
}

module.exports = {
  getAll,
  getOne,
  create,
  update,
  remove
};