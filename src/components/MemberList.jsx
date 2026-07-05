import MemberCard from "./MemberCard";

function MemberList({members, deleteMember}) {
    return (
        <div className="row">
            {/* map() pour parcourir le tableau des mem dont pour chaque element on creer un member card*/}
            {members.map((member) => (
                <MemberCard key={member.id} member={member} deleteMember={deleteMember} />
            ))}

        </div>
    );
}

export default MemberList;