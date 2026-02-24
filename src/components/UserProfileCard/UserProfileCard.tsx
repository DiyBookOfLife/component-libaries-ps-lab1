import type { UserProfileCardProps } from '../../types/index'


export default function UserProfile(props: UserProfileCardProps) {
  return (
    <div className="flex flex-col text-sm text-gray-500 w-64 mx-auto mb-6 mt-6">

      <h2>Name: {props.user.name}</h2>
      {/* conditionally show email */}
      {props.showEmail && (
        <p>Email: {props.user.email}</p>
      )}
      {/* conditionally show role */}
      {props.showRole && (
        <p>Title: {props.user.role}</p>
      )}
      {/* conditionally show user avatar  */}
      {props.user.avatarUrl && (
        <img
          src={props.user.avatarUrl}
          alt={props.user.name}
        />
      )}
      {/* call edit handler if provided */}
      {props.onEdit && (
        <button
          onClick={() => props.onEdit?.(props.user.id)}
          className="mt-2 bg-blue-500 text-white px-3 py-1 rounded"
        >
          Edit Profile
        </button>
      )}

      {props.children}

    </div>
  );
}


// export interface User {
//   id: string;
//   name: string;
//   email: string;
//   role: string;
//   avatarUrl?: string; 
// }
 
// export interface UserProfileCardProps {
//   user: User;
//   showEmail?: boolean;
//   showRole?: boolean;
//   onEdit?: (userId: string) => void;
//   children?: React.ReactNode;
// }
