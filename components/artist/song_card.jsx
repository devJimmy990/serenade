import Image from 'next/image';

const SongCard = ({ song }) => {
    return (
        <div class="artist">
            <Image src={song.img} alt={song.title} />
            <p>{song.title}</p>
        </div>
    );
}

export default SongCard;
