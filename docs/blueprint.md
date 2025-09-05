# **App Name**: Gridiron Standings

## Core Features:

- Admin Authentication: Secure the admin interface with email and password authentication, allowing access only to pre-approved admin accounts.
- Team Management: Enable admins to add and edit team information including team name, logo, wins, draws, and losses for multiple leagues (e.g., La Liga, Premier League, Champions League).
- Automatic Calculation: Automatically calculate Games Played (Wins + Draws + Losses) and Points (Wins*3 + Draws*1) whenever admin updates the number of wins, draws or losses.
- Real-time Updates: Utilize serverless functions to instantly reflect any changes made by admins on the user interface without needing to refresh the page.
- League Table Display: Display a sortable league table with Team Logo, Team Name, Games Played, Wins, Draws, Losses, and Points. Sort automatically by Points.
- PWA Support: Convert the app into a Progressive Web App (PWA) so that users can install it on their mobile devices.

## Style Guidelines:

- Primary color: Deep blue (#3867D6) to represent professionalism and trustworthiness.
- Background color: Light gray (#F5F7FA) for a clean and modern look.
- Accent color: Bright orange (#FF9F43) to highlight important actions and data.
- Font: 'Inter', a grotesque-style sans-serif font with a modern look, will be used for both headings and body text, creating a clean and readable user experience.
- Professional table layout, similar to La Liga rankings.
- Use team logos (uploaded by the admin) and clear, minimalistic icons for navigation.
- Smooth transitions and loading animations to improve user experience during real-time updates.