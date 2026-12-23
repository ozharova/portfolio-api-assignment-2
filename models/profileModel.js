let profiles = [
  {
    id: 1,
    name: "Assem Ozharova",
    email: "assem@example.com",
    title: "Backend Developer",
    bio: "I am a software engineering student.",
    skills: ["JavaScript", "Node.js"]
  }
];

function getAll() {
  return profiles;
}
function getById(id) {
  return profiles.find(profile => profile.id === id);
}
let nextId = 2;

function create(data) {
  const profile = {
    id: nextId++,
    name: data.name,
    email: data.email,
    title: data.title,
    bio: data.bio,
    skills: data.skills || []
  };

  profiles.push(profile);
  return profile;
}

function update(id, data) {
  const profile = getById(id);

  if (!profile) {
    return null;
  }

  profile.name = data.name;
  profile.email = data.email;
  profile.title = data.title;
  profile.bio = data.bio;
  profile.skills = data.skills || [];

  return profile;
}

function remove(id) {
  const index = profiles.findIndex(profile => profile.id === id);

  if (index === -1) {
    return null;
  }

  const deleted = profiles.splice(index, 1)[0];

  return deleted;
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};