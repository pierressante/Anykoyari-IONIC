import { Injectable } from '@angular/core';
import { Profile } from '../initialization/profile.interface';

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private readonly profile: Profile = {
    name: 'Peter Amisola',
    username: '@ptrmsll',
    email: 'peteramisola@gmail.com',
    address: 'Block 15 lot 15 Villa Baretto Canumay West Valenzuela City',
    avatar: 'assets/anykoyari/AMISOLA.jpg',
  };

  getProfile(): Profile {
    return this.profile;
  }
}