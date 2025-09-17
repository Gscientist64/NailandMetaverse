// Global routes defined here
export class Paths {
  static HOME_ROUTE = "/";
  static LANDING_ROUTE = "/home";
  static PROFILE_ROUTE = "/profile";
  static PROFILEEDIT_ROUTE = "/profile/edit";
  static COMMUNITIES_ROUTE = "/communities";
  static AUTH_ROUTE = "/auth";
  static LOGIN_ROUTE = "login";
  static REGISTER_ROUTE = "register";
  static FORGOTPASSWORD_ROUTE = "forgot-password";
  static CONFIRMACCOUNT_ROUTE = "confirm-account";
  static INTERESTTAGS_ROUTE = "interest-tags";
  static SETUPPROFILE_ROUTE = "setup-profile";
  static RESETPASSWORD_ROUTE = "reset-password";
  static ENTERCODE_ROUTE = "enter-code";
  static PASSWORDCHANGE_ROUTE = "password-change";
  static SETTINGS_ROUTE = "settings";

  // Chat
  static CHAT_ROUTE = "/chat";
  static CHATID_ROUTE = "/chat/:id";

  // Scan Chat
  static SCANCHAT_ROUTE = "/scan-chat";
  static SCANCHATRESULTS_ROUTE = "/scan-chat/scan-results";
  static COMMUNITYCHAT_ROUTE = "/scan-chat/community";
  static CURRENTCOMMUNITYCHAT_ROUTE = "/scan-chat/community/:chatId";
  static SCANCHATSETUP_ROUTE = "/scan-chat/setup";
  static PRIVATECHAT_ROUTE = "/scan-chat/private";
  static CURRENTPRIVATECHAT_ROUTE = "/scan-chat/private/:chatId";
}
