import { Card, CardContent, Typography, CardActionArea } from '@mui/material';
import { useNavigate } from 'react-router-dom';

interface ServiceCardProps {
  title: string;
  icon: string;
}

export default function ServiceCard({ title, icon }: ServiceCardProps) {
  const navigate = useNavigate();

  return (
    <Card elevation={24} sx={{ borderRadius: 8, transition: '0.3s', '&:hover': { transform: 'scale(1.65)' } }}>
      <CardActionArea onClick={() => navigate(`/book/${title}`)}>
        <CardContent sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h1" gutterBottom>{icon}</Typography>
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>{title}</Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}