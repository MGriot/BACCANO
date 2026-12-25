package it.baccano.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.os.Build;
import android.os.IBinder;

/** Tiene viva la stanza quando chi ospita passa al browser o blocca lo schermo: senza, Android congela l'app e tutti restano scollegati. */
public class RoomService extends Service {
    private static final String CHANNEL = "stanza";

    @Override public int onStartCommand(Intent i, int flags, int id) {
        NotificationChannel c = new NotificationChannel(CHANNEL, getString(R.string.room_open), NotificationManager.IMPORTANCE_LOW);
        getSystemService(NotificationManager.class).createNotificationChannel(c);
        PendingIntent back = PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class), PendingIntent.FLAG_IMMUTABLE);
        Notification n = new Notification.Builder(this, CHANNEL).setSmallIcon(R.drawable.ic_fg).setContentTitle(getString(R.string.room_open))
            .setContentText(getString(R.string.room_back)).setContentIntent(back).setOngoing(true).build();
        if (Build.VERSION.SDK_INT >= 29) startForeground(1, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_CONNECTED_DEVICE); else startForeground(1, n);
        return START_NOT_STICKY; // la stanza vive nell'attività: senza di lei il servizio non serve
    }
    @Override public IBinder onBind(Intent i) { return null; }
}
