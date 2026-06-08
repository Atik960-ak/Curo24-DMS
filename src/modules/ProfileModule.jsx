import React from 'react';
import { Button } from '@/components/ui/button';
import { Star, Users, Award, CheckCircle, Mail, Phone, MapPin } from 'lucide-react';

const ProfileModule = ({ userProfile, showToast }) => (
  <div className="space-y-6">
    <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8">
      <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6 mb-8">
        <div className="relative">
          <img  className="w-24 h-24 rounded-full object-cover border-4 border-purple-500" alt="Doctor profile photo" src="https://images.unsplash.com/photo-1588966915713-6d43603478e5" />
          <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-2 border-gray-900"></div>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white text-center md:text-left">{userProfile.name}</h2>
          <p className="text-purple-400 text-lg text-center md:text-left">{userProfile.specialty}</p>
          <div className="flex items-center justify-center md:justify-start space-x-4 mt-2">
            <div className="flex items-center">
              <Star className="w-4 h-4 text-yellow-400 mr-1" />
              <span className="text-white">{userProfile.rating}</span>
            </div>
            <div className="flex items-center">
              <Users className="w-4 h-4 text-blue-400 mr-1" />
              <span className="text-white">{userProfile.patients} patients</span>
            </div>
            <div className="flex items-center">
              <Award className="w-4 h-4 text-green-400 mr-1" />
              <span className="text-white">{userProfile.experience}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Professional Information</h3>
          <div className="space-y-4">
            <div className="flex justify-between p-3 bg-gray-800/30 rounded-lg">
              <span className="text-gray-400">Medical License</span>
              <span className="text-white">MD-2024-789456</span>
            </div>
            <div className="flex justify-between p-3 bg-gray-800/30 rounded-lg">
              <span className="text-gray-400">Specialization</span>
              <span className="text-white">Interventional Cardiology</span>
            </div>
            <div className="flex justify-between p-3 bg-gray-800/30 rounded-lg">
              <span className="text-gray-400">Hospital Affiliation</span>
              <span className="text-white">City General Hospital</span>
            </div>
            <div className="flex justify-between p-3 bg-gray-800/30 rounded-lg">
              <span className="text-gray-400">Board Certification</span>
              <span className="text-green-400 flex items-center">
                <CheckCircle className="w-4 h-4 mr-1" />
                Verified
              </span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Contact Information</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg">
              <Mail className="w-4 h-4 text-blue-400" />
              <span className="text-white">sarah.johnson@hospital.com</span>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg">
              <Phone className="w-4 h-4 text-green-400" />
              <span className="text-white">+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg">
              <MapPin className="w-4 h-4 text-red-400" />
              <span className="text-white">123 Medical Center Dr, City, State</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex space-x-4">
        <Button onClick={() => showToast()} className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
          Edit Profile
        </Button>
        <Button onClick={() => showToast()} variant="outline" className="border-blue-500 text-blue-400 hover:bg-blue-500/10 hover:text-blue-300">
          Update Availability
        </Button>
        <Button onClick={() => showToast()} variant="outline" className="border-green-500 text-green-400 hover:bg-green-500/10 hover:text-green-300">
          Manage Documents
        </Button>
      </div>
    </div>
  </div>
);

export default ProfileModule;