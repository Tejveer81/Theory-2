// API endpoint that returns the "about" portion of profile.json
import profileData from "@/data/profile.json";

export default function handler(req, res) {
  res.status(200).json(profileData.about);
}
