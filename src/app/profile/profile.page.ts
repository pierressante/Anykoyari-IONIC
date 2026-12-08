import { Component, inject } from '@angular/core';
import { Profile } from '../initialization/profile.interface';
import { ProfileService } from '../services/profile.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: false,
})
export class ProfilePage {
  private readonly profileService = inject(ProfileService);
  profile: Profile = this.profileService.getProfile();

}