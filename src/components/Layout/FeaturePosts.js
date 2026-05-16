import React from 'react';
import { makeStyles } from '@mui/styles';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Box from '@mui/material/Box';
import teachApp from '../../assets/images/teach-app.jpg'
import parentApp from '../../assets/images/parents-app.png'

const useStyles = makeStyles(theme => ({
  card: {
    display: 'flex',
    borderRadius: 14,
    overflow: 'hidden',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    border: '1px solid #e8ecf0',
    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
    },
  },
  cardDetails: {
    flex: 1,
  },
  cardMedia: {
    width: 160,
  }
  
}));

const featuredPosts = [
    {
      title: 'Parents App',
      date: 'Available on Google play store',
      description: [
        'School calendar and circular',
        'Grade time table',
        'Student attendance',
        'Exams and time table',
        'Student reports'
      ],
      imageUrl: parentApp
    },
    {
      title: 'Teachers App',
      date: 'Available on Google play store',
      description: [
        'School calendar and circular',
        'Teacher time table',
        'Grade time table',
        'Feed student attendance',
        'Feed exam marks & reports'
      ],
      imageUrl: teachApp
    },
  ];

export default function FeaturePosts(props) {
   const classes = useStyles();
    return (
        <React.Fragment>
            <Grid container spacing={4}>
            {featuredPosts.map(post => (
              <Grid item key={post.title} xs={12} md={6}>
                <CardActionArea component="a" href="#">
                  <Card className={classes.card}>
                    <div className={classes.cardDetails}>
                      <CardContent>
                        <Typography component="h2" variant="h5">
                          {post.title}
                        </Typography>
                        {/*<Typography variant="subtitle1" color="textSecondary">
                          {post.date}
                        </Typography> */}
                        <Typography variant="subtitle1" paragraph>
                          {post.description.map((opt, key) => {
                            return (
                              <div key={key}>{key+1}. {opt}</div>
                            )
                          })}
                        </Typography>
                       {/* <Typography variant="subtitle1" color="primary">
                          Continue reading...
                        </Typography> */}
                      </CardContent>
                    </div>
                    <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                      <CardMedia
                        className={classes.cardMedia}
                        image={post.imageUrl}
                        title="Image title"
                      />
                    </Box>
                  </Card>
                </CardActionArea>
              </Grid>
            ))}
          </Grid>
        </React.Fragment>
    )
}