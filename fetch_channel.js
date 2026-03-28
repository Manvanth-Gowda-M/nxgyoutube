async function getChannel() {
  const res = await fetch('https://www.youtube.com/@nexgenxplorer');
  const body = await res.text();
  
  const idMatch = body.match(/ itemprop="identifier" content="([^"]+)"/);
  if (idMatch) {
    console.log('Channel ID:', idMatch[1]);
  } else {
    // try another regex
    const channelIdMatch = body.match(/channelId":"([^"]+)"/);
    console.log('Channel ID 2:', channelIdMatch ? channelIdMatch[1] : 'not found');
  }

  // Also extract ytInitialData to get some videos
  const ytDataMatch = body.match(/var ytInitialData = ({.*?});/);
  if (ytDataMatch) {
    try {
      const data = JSON.parse(ytDataMatch[1]);
      let videos = [];
      const tabs = data.contents?.twoColumnBrowseResultsRenderer?.tabs;
      if (tabs) {
        for (const tab of tabs) {
          if (tab.tabRenderer?.title === 'Videos') {
            const items = tab.tabRenderer.content?.richGridRenderer?.contents;
            if (items) {
               for (const item of items) {
                 const videoRenderer = item.richItemRenderer?.content?.videoRenderer;
                 if (videoRenderer) {
                    videos.push({
                      id: videoRenderer.videoId,
                      title: videoRenderer.title?.runs[0]?.text,
                      views: videoRenderer.viewCountText?.simpleText,
                      time: videoRenderer.publishedTimeText?.simpleText,
                      duration: videoRenderer.lengthText?.simpleText,
                    });
                 }
               }
            }
          }
        }
      }
      if (videos.length === 0) {
          // Check home tab if videos tab logic failed
          const homeTab = tabs.find(t => t.tabRenderer?.title === 'Home');
          if (homeTab) {
              const sections = homeTab.tabRenderer.content?.sectionListRenderer?.contents;
              if (sections) {
                  const itemsRow = sections[0]?.itemSectionRenderer?.contents[0]?.shelfRenderer?.content?.horizontalListRenderer?.items;
                  if (itemsRow) {
                      for (const item of itemsRow) {
                          const videoRenderer = item.gridVideoRenderer;
                          if (videoRenderer) {
                              videos.push({
                                  id: videoRenderer.videoId,
                                  title: videoRenderer.title?.runs[0]?.text,
                                  views: videoRenderer.viewCountText?.simpleText,
                                  time: videoRenderer.publishedTimeText?.simpleText,
                                  duration: videoRenderer.lengthText?.simpleText,
                              });
                          }
                      }
                  }
              }
          }
      }
      console.log('Videos:', videos.slice(0, 6));
    } catch (e) {
      console.error('Error parsing ytInitialData');
    }
  }
}

getChannel();
