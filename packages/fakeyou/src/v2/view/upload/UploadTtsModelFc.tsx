import React, { useState } from 'react';
import { ApiConfig } from '@storyteller/components';
import { SessionTtsModelUploadResultListFc } from '../_common/SessionTtsModelUploadResultsListFc';
import { SessionWrapper } from '@storyteller/components/src/session/SessionWrapper';
import { TtsModelUploadJob } from '@storyteller/components/src/jobs/TtsModelUploadJobs';
import { DiscordLink } from '@storyteller/components/src/elements/DiscordLink';
import { useHistory } from "react-router-dom";
import { v4 as uuidv4 } from 'uuid';
import { BackLink } from '../_common/BackLink';
import { FrontendUrlConfig } from '../../../common/FrontendUrlConfig';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faLink, faUpload } from "@fortawesome/free-solid-svg-icons";

interface Props {
  sessionWrapper: SessionWrapper,
  enqueueTtsModelUploadJob: (jobToken: string) => void,
  ttsModelUploadJobs: Array<TtsModelUploadJob>,
}

interface TtsModelUploadJobResponsePayload {
  success: boolean,
  job_token?: string,
}

function UploadTtsModelFc(props: Props) {
  let history = useHistory();

  const [downloadUrl, setDownloadUrl] = useState('')
  const [title, setTitle] = useState('')
  const [downloadUrlInvalidReason] = useState('')
  const [titleInvalidReason] = useState('')

  if (!props.sessionWrapper.isLoggedIn()) {
    return <div>You need to create an account or sign in.</div>
  }

  const handleDownloadUrlChange = (ev: React.FormEvent<HTMLInputElement>) => {
    ev.preventDefault();
    const downloadUrlValue = (ev.target as HTMLInputElement).value;
    setDownloadUrl(downloadUrlValue);
    return false;
  }

  const handleTitleChange = (ev: React.FormEvent<HTMLInputElement>) => {
    ev.preventDefault();
    const titleValue = (ev.target as HTMLInputElement).value;
    setTitle(titleValue);
    return false;
  }

  const handleFormSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();

    const api = new ApiConfig();
    const endpointUrl = api.uploadTts();
    
    let idempotencyToken = uuidv4();

    const request = {
      idempotency_token: idempotencyToken,
      title: title,
      download_url: downloadUrl,
    }

    fetch(endpointUrl, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(request),
    })
    .then(res => res.json())
    .then(res => {
      let response : TtsModelUploadJobResponsePayload = res;
      
      if (!response.success || response.job_token === undefined) {
        return;
      }

      console.log('enqueuing...')

      props.enqueueTtsModelUploadJob(response.job_token);

      history.push('/');
    })
    .catch(e => {
      //this.props.onSpeakErrorCallback();
    });

    return false;
  }

  return (
    <div>
      <div className="container py-5">
        <div className="d-flex flex-column">
      <h1 className="display-5 fw-bold"> Upload Voice (TTS Model) </h1>
      <h3 className="mb-4">This works just like YouTube!</h3>

      <div className="alert alert-primary mb-4">
        <strong>Content Creator Rewards!</strong> 
        <br>
        </br>
        {/*<p>You can help FakeYou grow by uploading Tacotron2 models. 
        The person that uploads the most models will get $100, 
        the person that uploads the most popular model will get $100,
        and a number of other lucky winners will be chosen at random to 
        recieve cash prizes. Uploaders will also get queue priority!</p>*/}
        
          As you upload and help us grow, you'll earn unique perks such as featured 
          roles in Discord, queue priority, and more!
        
      </div>
      

      <p>
        If you're new to voice cloning, join our <DiscordLink /> to get started. We have a friendly 
        community that can help you start creating your own voices of your favorite characters.
      </p>

      <br />

      {/* TODO TEMP (2022-03-08) <p>
        FakeYou currently supports <em>Tacotron 2</em>, GlowTTS, and a custom synthesizer architecture 
        that we intend to open source. We'll soon add TalkNet, custom vocoder uploads, and more model 
        architectures.
      </p>*/}

      

      <p>
        Once your voice is successfully uploaded, you'll be able to start using it and sharing it 
        with others. You'll also be able to edit the title, tags, and vocoder used, so don't worry
        if you typo something.
      </p>

      

      {/* TODO TEMP (2022-03-08) <p>
        Please do not upload voices that you didn't train yourself or voices of individuals
        who wish to not be voice cloned. We'll post a list of banned voices soon.
      </p>*/}

      
      </div>
      </div>
      <form onSubmit={handleFormSubmit}>
      <div className="container-panel">
        <div className="panel p-3 p-lg-4 load-hidden mt-lg-0">
        <div className="field">
          <label className="sub-title">Title, eg. "Goku (Sean Schemmel)"</label>
          <div className="form-group input-icon">
            
            <input className="form-control" type="text" placeholder="Title" value={title} onChange={handleTitleChange}  />
            <FontAwesomeIcon icon={faPencil} className="class form-control-feedback " />
            <span className="icon is-small is-left">
              
              <i className="fas fa-user"></i>
            </span>
            <span className="icon is-small is-right">
              <i className="fas fa-check"></i>
            </span>
          </div>
          <p className="help">{titleInvalidReason}</p>
        </div>
       <br />

        {/* 
        https://drive.google.com/file/d/{TOKEN}/view?usp=sharing
        */}
        <div className="field">
          <label className="sub-title">Download URL, eg. Google Drive link</label>
          <div className="form-group input-icon">
            <input className="form-control" type="text" placeholder="Download URL" value={downloadUrl} onChange={handleDownloadUrlChange} />
            <FontAwesomeIcon icon={faLink} className="class form-control-feedback " />
            <span className="icon is-small is-left">
              <i className="fas fa-envelope"></i>
            </span>
            <span className="icon is-small is-right">
              <i className="fas fa-exclamation-triangle"></i>
            </span>
          </div>
          <p className="help">{downloadUrlInvalidReason}</p>
        </div>
        
        <br />
        <div className="d-flex flex-column flex-lg-row w-100 gap-3 mt-2">
      
        <button type="button" className="tn btn-primary btn-lg w-100">
          <i><FontAwesomeIcon icon={faUpload} className="class form-control-feedback" /></i> Upload</button>
        {/*<div className="field is-grouped">
          <div className="control">
            <button className="button is-link is-large is-fullwidth">Upload</button>
          </div>
        </div>*/}
        </div>
        </div>
        </div>
        
      </form>
      <br />
      <div className="container pt-4 pb-5">
      <BackLink link={FrontendUrlConfig.contributePage()} text="Back to contribute page" />
      </div>
      

      <SessionTtsModelUploadResultListFc
        modelUploadJobs={props.ttsModelUploadJobs}
        />
    </div>
  )
}

export { UploadTtsModelFc };
